import pg from 'pg'
import { assertLive, Rejected, type Snapshot } from './model'

const LOCK = 7392020
/** The channel a new instance asks the leader on to hand over (SKATGO-156). */
const HANDOFF = 'skatgo_leader_handoff'
export class Store {
  pool: pg.Pool
  private leader?: pg.PoolClient
  epoch = 0
  constructor(url: string) {
    this.pool = new pg.Pool({
      connectionString: url, max: 8, connectionTimeoutMillis: 5000,
      query_timeout: 10_000, application_name: 'skatgo-multiplayer',
    })
    this.pool.on('error', () => console.error('database_pool_error'))
  }
  async migrate() {
    const c = await this.pool.connect()
    try {
      await c.query('BEGIN')
      await c.query('SELECT pg_advisory_xact_lock($1)', [LOCK + 1])
      await c.query(`
        CREATE TABLE IF NOT EXISTS multiplayer_leader (
          id integer PRIMARY KEY CHECK (id = 1), epoch integer NOT NULL
        );
        INSERT INTO multiplayer_leader VALUES (1, 0) ON CONFLICT DO NOTHING;
        CREATE TABLE IF NOT EXISTS multiplayer_rooms (
          id text PRIMARY KEY, snapshot jsonb NOT NULL, expires_at bigint NOT NULL
        );
        CREATE TABLE IF NOT EXISTS multiplayer_commands (
          room_id text NOT NULL REFERENCES multiplayer_rooms(id) ON DELETE CASCADE,
          seat integer NOT NULL, id text NOT NULL, fingerprint text NOT NULL,
          receipt jsonb NOT NULL, PRIMARY KEY (room_id, seat, id)
        );
        CREATE INDEX IF NOT EXISTS multiplayer_rooms_expiry ON multiplayer_rooms(expires_at);
        CREATE TABLE IF NOT EXISTS daily_deals (
          day text PRIMARY KEY, deals jsonb NOT NULL
        );
        CREATE TABLE IF NOT EXISTS daily_entries (
          day text NOT NULL REFERENCES daily_deals(day), player text NOT NULL,
          actions jsonb NOT NULL, deals jsonb NOT NULL, total integer NOT NULL,
          created_at bigint NOT NULL, finished_at bigint, PRIMARY KEY (day, player)
        );
        ALTER TABLE daily_entries ADD COLUMN IF NOT EXISTS nickname text;
        ALTER TABLE daily_deals ADD COLUMN IF NOT EXISTS computer text NOT NULL DEFAULT 'heuristic';
        -- A day has one tournament per size (SKATGO-77). Everything stored before is the six-deal one;
        -- the default also keeps a previous version's writes right while a deploy overlaps.
        ALTER TABLE daily_deals ADD COLUMN IF NOT EXISTS size integer NOT NULL DEFAULT 6;
        ALTER TABLE daily_entries ADD COLUMN IF NOT EXISTS size integer NOT NULL DEFAULT 6;
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_index i JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY(i.indkey)
             WHERE i.indrelid = 'daily_deals'::regclass AND i.indisprimary AND a.attname = 'size'
          ) THEN
            ALTER TABLE daily_entries DROP CONSTRAINT daily_entries_day_fkey;
            ALTER TABLE daily_entries DROP CONSTRAINT daily_entries_pkey;
            ALTER TABLE daily_deals DROP CONSTRAINT daily_deals_pkey;
            ALTER TABLE daily_deals ADD PRIMARY KEY (day, size);
            ALTER TABLE daily_entries ADD PRIMARY KEY (day, size, player);
            ALTER TABLE daily_entries ADD FOREIGN KEY (day, size) REFERENCES daily_deals (day, size);
          END IF;
        END $$;
        -- A player's current name (SKATGO-90): the one each newly finished entry goes on its board under.
        -- The names already on entries are never changed (the human's red line); a player who set names
        -- before keeps the last one as their current name.
        CREATE TABLE IF NOT EXISTS daily_players (
          player text PRIMARY KEY, nickname text NOT NULL, created_at bigint NOT NULL
        );
        INSERT INTO daily_players (player, nickname, created_at)
          SELECT DISTINCT ON (player) player, nickname, created_at FROM daily_entries WHERE nickname IS NOT NULL
           ORDER BY player, day DESC, finished_at DESC NULLS LAST
          ON CONFLICT DO NOTHING;
        -- One person under several ids — guest days on other devices, a guest who signed up later — written by
        -- hand (SKATGO-123, the human: 「ju开头那几个人，算一个人……mark也是同一个人」): the tournament's Elo counts
        -- the days of player as those of same_as.
        CREATE TABLE IF NOT EXISTS player_aliases (
          player text PRIMARY KEY, same_as text NOT NULL
        );
        -- The "Sieg sichern" ladder's record per account (SKATGO-109): solved once answered right, and every
        -- wrong answer counted. SKATGO-110 put new puzzles under the same step numbers, so the first table's
        -- records went with the old puzzles (the human: 「原有答题记录可以删除」).
        DROP TABLE IF EXISTS ladder_steps;
        -- Whose private table brought an account (SKATGO-117): a guest who signed up at a table, recorded once.
        CREATE TABLE IF NOT EXISTS account_referrals (
          account text PRIMARY KEY, referrer text NOT NULL, room_id text NOT NULL, created_at bigint NOT NULL
        );
        -- What people write, in each language of the site (SKATGO-124): one row per text and language, keyed by the
        -- text's sha256, so a text is translated once wherever it stands. source_lang is the language it was written
        -- in; text is it in lang, as written when the two are the same.
        CREATE TABLE IF NOT EXISTS translations (
          hash text NOT NULL, lang text NOT NULL, source_lang text NOT NULL, text text NOT NULL, created_at bigint NOT NULL,
          PRIMARY KEY (hash, lang)
        );
        -- The forum (SKATGO-118): posts (one list since SKATGO-247, the section no longer read), flat comments, and reports — once per reporter
        -- and thing reported. An author's delete removes the row and what hangs from it.
        CREATE TABLE IF NOT EXISTS forum_posts (
          id bigserial PRIMARY KEY, section text NOT NULL, author text NOT NULL,
          official boolean NOT NULL, title text NOT NULL, body text NOT NULL, indexed boolean NOT NULL DEFAULT false,
          hidden_reason text, created_at bigint NOT NULL, last_activity bigint NOT NULL
        );
        CREATE INDEX IF NOT EXISTS forum_posts_list ON forum_posts (last_activity DESC);
        CREATE INDEX IF NOT EXISTS forum_posts_author ON forum_posts (author, created_at);
        CREATE TABLE IF NOT EXISTS forum_comments (
          id bigserial PRIMARY KEY, post_id bigint NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
          author text NOT NULL, official boolean NOT NULL, body text NOT NULL, hidden_reason text, created_at bigint NOT NULL
        );
        CREATE INDEX IF NOT EXISTS forum_comments_post ON forum_comments (post_id, created_at);
        CREATE INDEX IF NOT EXISTS forum_comments_author ON forum_comments (author, created_at);
        CREATE TABLE IF NOT EXISTS forum_reports (
          id bigserial PRIMARY KEY, post_id bigint NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
          comment_id bigint REFERENCES forum_comments(id) ON DELETE CASCADE, reporter text NOT NULL, reason text,
          created_at bigint NOT NULL, resolved_at bigint
        );
        CREATE UNIQUE INDEX IF NOT EXISTS forum_reports_once ON forum_reports (reporter, post_id, (coalesce(comment_id, 0)));
        -- Three lists since SKATGO-231: SkatGo's articles of before are announcements, at the same addresses, the
        -- discussion the players' own.
        UPDATE forum_posts SET section = 'news' WHERE section = 'articles';
        -- Two lists since SKATGO-234: the advanced course left the forum; a lesson posted there is an announcement.
        UPDATE forum_posts SET section = 'news' WHERE section = 'guides';
        -- A player's face (SKATGO-232): the seed of the look they drew, or the picture they uploaded (256×256 WebP or
        -- JPEG, its id new with each upload); no row is the picture of their name.
        CREATE TABLE IF NOT EXISTS player_avatars (
          player text PRIMARY KEY, seed text, image_id text UNIQUE, image bytea, image_type text, updated_at bigint NOT NULL
        );
        -- Who was named with "@" in a post or comment (SKATGO-232), once each, and when they saw it on /profile.
        CREATE TABLE IF NOT EXISTS forum_mentions (
          id bigserial PRIMARY KEY, player text NOT NULL, post_id bigint NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
          comment_id bigint REFERENCES forum_comments(id) ON DELETE CASCADE, created_at bigint NOT NULL, read_at bigint
        );
        CREATE UNIQUE INDEX IF NOT EXISTS forum_mentions_once ON forum_mentions (player, post_id, (coalesce(comment_id, 0)));
        CREATE INDEX IF NOT EXISTS forum_mentions_player ON forum_mentions (player, created_at DESC);
        -- A signed-in player's finished free deals (SKATGO-128), for their record of play: once per game (its pool, deal
        -- and start), with the day it was played and, in the player's game and in the AI's game of the same deal, the
        -- three seats' Seeger-Fabian scores ([0] the player's), who declared and whether they won, and since SKATGO-169 which
        -- game it was and its card points.
        CREATE TABLE IF NOT EXISTS play_deals (
          player text NOT NULL, game text NOT NULL, day text NOT NULL, at bigint NOT NULL, mine jsonb NOT NULL,
          ai jsonb NOT NULL, PRIMARY KEY (player, game)
        );
        CREATE TABLE IF NOT EXISTS persona_players (
          player text PRIMARY KEY CHECK (player LIKE 'sim:%'),
          nickname text NOT NULL, created_at bigint NOT NULL
        );
        CREATE UNIQUE INDEX IF NOT EXISTS persona_names ON persona_players (lower(nickname));
        CREATE TABLE IF NOT EXISTS persona_jobs (
          player text NOT NULL REFERENCES persona_players(player), day text NOT NULL, slot text NOT NULL,
          size integer NOT NULL CHECK (size IN (0, 1, 6)), due bigint NOT NULL, snapshot jsonb NOT NULL,
          pool_version text, free_index integer, attempts integer NOT NULL DEFAULT 0, retry_at bigint NOT NULL DEFAULT 0,
          error text, result jsonb, completed_at bigint, PRIMARY KEY (player, day, slot)
        );
        CREATE INDEX IF NOT EXISTS persona_due ON persona_jobs (day, due) WHERE result IS NULL;
        CREATE UNIQUE INDEX IF NOT EXISTS persona_free_once ON persona_jobs (player, pool_version, free_index)
          WHERE free_index IS NOT NULL;
        CREATE TABLE IF NOT EXISTS persona_control (
          id integer PRIMARY KEY CHECK (id = 1), enabled boolean NOT NULL,
          population integer NOT NULL CHECK (population BETWEEN 1 AND 500),
          revision integer NOT NULL DEFAULT 1, updated_at bigint NOT NULL,
          heartbeat_at bigint, tick_ms integer, last_error text
        );
        -- The weeks' analyses of SKATGO-128 are gone (SKATGO-232, the human: 「skat profile里的每周分析，删掉，去掉这个功能」);
        -- their rows were backed up before.
        DROP TABLE IF EXISTS profile_notes;
        -- A shared deal of the day (SKATGO-132): its code, the day, whose it is, the table's three Seeger-Fabian scores
        -- ([0] the player's) and the player's place among that day's players when shared — the link carries the code, so
        -- no one makes a card say what was not played. One per player and day.
        CREATE TABLE IF NOT EXISTS dod_shares (
          code text PRIMARY KEY, day text NOT NULL, player text NOT NULL, scores jsonb NOT NULL, declarer smallint,
          created_at bigint NOT NULL, UNIQUE (day, player)
        );
        CREATE TABLE IF NOT EXISTS ladder_answers (
          player text NOT NULL, step text NOT NULL, solved_at bigint, misses integer NOT NULL DEFAULT 0,
          updated_at bigint NOT NULL, PRIMARY KEY (player, step)
        );
        -- Hard hands' progress (SKATGO-249): the deals of each kind an account has passed, by number — won, or lost where
        -- SkatZero's run of the same cards lost too. A pass is never taken back.
        CREATE TABLE IF NOT EXISTS challenge_passes (
          player text NOT NULL CHECK (player LIKE 'user:%'), kind text NOT NULL, n smallint NOT NULL CHECK (n BETWEEN 1 AND 30),
          passed_at bigint NOT NULL, PRIMARY KEY (player, kind, n)
        );
        -- The bidding practice's record (SKATGO-150): per account and question the first answer given (0 a pass, else the
        -- bid) — the analysis counts it alone — and whether a later answer got it right, which clears it from the mistakes.
        CREATE TABLE IF NOT EXISTS bidding_answers (
          player text NOT NULL, question text NOT NULL, first smallint NOT NULL, fixed boolean NOT NULL DEFAULT false,
          answered_at bigint NOT NULL, updated_at bigint NOT NULL, PRIMARY KEY (player, question)
        );
        -- Since SKATGO-151 an attempt is two steps: the contract chosen and, when asked, the bid. SKATGO-150's rows keep
        -- their one number in "first" and are read as the contract it stood for.
        ALTER TABLE bidding_answers ADD COLUMN IF NOT EXISTS contract text;
        ALTER TABLE bidding_answers ADD COLUMN IF NOT EXISTS value smallint;
        ALTER TABLE bidding_answers ALTER COLUMN first DROP NOT NULL;
        -- SKATGO-159 started the questions over, named "v2-…" (the human: 「用户已经答过的，可以删除记录，不要影响新版」):
        -- every answer to the questions before goes.
        DELETE FROM bidding_answers WHERE question NOT LIKE 'v2-%';
        -- The League (SKATGO-204): an account's coins, from a check-in on the first open of each Berlin day, its tier (0
        -- Bronze … 6 Legend since SKATGO-252, 5 before) and its league points in that tier.
        CREATE TABLE IF NOT EXISTS league_players (
          player text PRIMARY KEY CHECK (player LIKE 'user:%'), coins integer NOT NULL DEFAULT 0 CHECK (coins >= 0),
          tier smallint NOT NULL DEFAULT 0 CHECK (tier BETWEEN 0 AND 5), points integer NOT NULL DEFAULT 0,
          checkin_day text, updated_at bigint NOT NULL
        );
        CREATE INDEX IF NOT EXISTS league_players_tier ON league_players (tier, points DESC);
        -- A League sitting, its own id (a room's number comes free again): its room, its tier, who sat where first (an
        -- account, or a persona), and when it ended; its result column held SKATGO-204's round result.
        CREATE TABLE IF NOT EXISTS league_matches (
          id text PRIMARY KEY, room text NOT NULL, tier smallint NOT NULL, seats jsonb NOT NULL, created_at bigint NOT NULL,
          finished_at bigint, result jsonb
        );
        -- Each finished deal of a sitting: the pool deal it was and its every move, so a player's review of it can be
        -- worked out after the room is gone.
        CREATE TABLE IF NOT EXISTS league_deals (
          match text NOT NULL, deal smallint NOT NULL, pool text NOT NULL, pool_id integer NOT NULL, dealer smallint NOT NULL,
          log jsonb NOT NULL, PRIMARY KEY (match, deal)
        );
        -- SKATGO-205 scores each deal: the League points it brought each seat (null for a persona's).
        ALTER TABLE league_deals ADD COLUMN IF NOT EXISTS points jsonb;
        -- SKATGO-206: the seats whose person did not see the deal to its end and lost it (left, or away a minute); a seat
        -- still null in points is one whose person was away when it ended, not counted yet.
        ALTER TABLE league_deals ADD COLUMN IF NOT EXISTS forfeits jsonb;
        -- SKATGO-205 changed the points' scale (a deal at a time, +30 up and −20 down, not places in rounds): the points
        -- earned before start again from 0, tier and coins kept — once, the rows on the old scale (1) moving to the new (2).
        ALTER TABLE league_players ADD COLUMN IF NOT EXISTS scale smallint NOT NULL DEFAULT 1;
        UPDATE league_players SET points = 0, scale = 2 WHERE scale = 1;
        ALTER TABLE league_players ALTER COLUMN scale SET DEFAULT 2;
        -- SKATGO-216 scores a deal by Seeger-Fabian against the table (+1000 up, −1000 down): the points on the old scale (2)
        -- start again from 0 on the new (3), tier and coins kept — once.
        UPDATE league_players SET points = 0, scale = 3 WHERE scale = 2;
        ALTER TABLE league_players ALTER COLUMN scale SET DEFAULT 3;
        -- SKATGO-207: Bronze stops at 0, not at −20; a Bronze row below it comes up to 0 (once; none is left after).
        UPDATE league_players SET points = 0 WHERE tier = 0 AND points < 0;
        -- SKATGO-217 starts each tier at 1000, 2000 up and 0 down (it was 0, +1000 and −1000): a row on scale 3 keeps its
        -- distance to the lines, 1000 added, tier and coins kept — once; a new account starts at 1000.
        UPDATE league_players SET points = points + 1000, scale = 4 WHERE scale = 3;
        ALTER TABLE league_players ALTER COLUMN scale SET DEFAULT 4;
        ALTER TABLE league_players ALTER COLUMN points SET DEFAULT 1000;
        -- SKATGO-219 starts each tier at 1500, 3000 up and 0 down (the human: 「现有玩家的分数，按照新的3000分，按比例换算一下
        -- 覆盖到db里，不要给人家清零了」): a row on scale 4 is scaled by 1.5 to a whole number, keeping its place between the
        -- lines, tier and coins kept — once; a new account starts at 1500.
        UPDATE league_players SET points = round(points * 1.5), scale = 5 WHERE scale = 4;
        ALTER TABLE league_players ALTER COLUMN scale SET DEFAULT 5;
        ALTER TABLE league_players ALTER COLUMN points SET DEFAULT 1500;
        -- SKATGO-237 moves the promotion line to 2000, start 1500 and relegation 0 kept (the human: 「确保他们这个进度不变，
        -- 分数按百分比换算」): a row on scale 5 is scaled by 2/3 to a whole number, keeping its place between 0 and the
        -- promotion line, tier and coins kept — once; a new account still starts at 1500.
        UPDATE league_players SET points = round(points * 2 / 3.0), scale = 6 WHERE scale = 5;
        ALTER TABLE league_players ALTER COLUMN scale SET DEFAULT 6;
        -- SKATGO-238 starts each tier at 1000, halfway to the 2000 line (the human: 「1000吧， 好理解」): a new account starts
        -- there; nobody's points change, the lines being where they were.
        ALTER TABLE league_players ALTER COLUMN points SET DEFAULT 1000;
        -- SKATGO-251: each Berlin day's pool of League deals, made ahead by the leader — dealer (0–2), deck (32 cards as
        -- free play's pool writes them), every seat's SkatZero bidding, and the seat holding the strongest hand (null when
        -- all would pass) — and which deal of which pool each account has been dealt, so it never gets one twice.
        CREATE TABLE IF NOT EXISTS league_pool (
          day text NOT NULL, n integer NOT NULL, dealer smallint NOT NULL, deck text NOT NULL, computers jsonb NOT NULL,
          strongest smallint, created_at bigint NOT NULL, PRIMARY KEY (day, n)
        );
        CREATE TABLE IF NOT EXISTS league_seen (
          player text NOT NULL, pool text NOT NULL, pool_id integer NOT NULL, PRIMARY KEY (player, pool, pool_id)
        );
        -- SKATGO-252 puts Ruby between Platinum and Diamond (seven tiers): a row counted in six (tiers 6) at Diamond (4) or
        -- Legend (5) moves up one, to where that tier stands now, points and coins kept — once, the account's row and each
        -- sitting's; every row then counts in seven, and a new one does.
        ALTER TABLE league_players DROP CONSTRAINT IF EXISTS league_players_tier_check;
        ALTER TABLE league_players ADD COLUMN IF NOT EXISTS tiers smallint NOT NULL DEFAULT 6;
        UPDATE league_players SET tier = CASE WHEN tier >= 4 THEN tier + 1 ELSE tier END, tiers = 7 WHERE tiers = 6;
        ALTER TABLE league_players ALTER COLUMN tiers SET DEFAULT 7;
        ALTER TABLE league_players ADD CONSTRAINT league_players_tier_check CHECK (tier BETWEEN 0 AND 6);
        ALTER TABLE league_matches ADD COLUMN IF NOT EXISTS tiers smallint NOT NULL DEFAULT 6;
        UPDATE league_matches SET tier = CASE WHEN tier >= 4 THEN tier + 1 ELSE tier END, tiers = 7 WHERE tiers = 6;
        ALTER TABLE league_matches ALTER COLUMN tiers SET DEFAULT 7;
        -- SKATGO-163 made tables rooms with a number, every seat an account's: the tables of before (schema 2, seats
        -- held by browser tokens) end here; the deploy backs them up first.
        DELETE FROM multiplayer_rooms WHERE snapshot->>'schema' = '2';
      `)
      await c.query('COMMIT')
    } catch (e) {
      await c.query('ROLLBACK')
      throw e
    } finally { c.release() }
  }
  async acquire(onLost: () => void) {
    if (this.leader) return true
    const c = await this.pool.connect()
    const { rows } = await c.query('SELECT pg_try_advisory_lock($1) AS locked', [LOCK])
    if (!rows[0].locked) { c.release(); return false }
    this.leader = c
    c.on('error', onLost)
    const result = await c.query('UPDATE multiplayer_leader SET epoch = epoch + 1 WHERE id = 1 RETURNING epoch')
    this.epoch = result.rows[0].epoch
    return true
  }
  // The hand-over at a deploy (SKATGO-156, the human: 「部署东西这么久？」): Render switches traffic to a new instance as soon
  // as it is up, but keeps the old one — the leader — for a minute more and more, and the new one served nothing until the
  // old let go of the lock, about three minutes each deploy. Now the new instance, once it can serve, asks the leader over
  // Postgres to step down, and the leader gives up its tables and the lock at once.

  /** The leader hears a newcomer's request on its own connection. */
  async listenHandoff(onRequest: (from: string) => void) {
    if (!this.leader) return
    this.leader.on('notification', (n) => { if (n.channel === HANDOFF) onRequest(n.payload ?? '') })
    await this.leader.query(`LISTEN ${HANDOFF}`)
  }
  /** A newcomer, ready to serve, asks whoever leads to step down. */
  async requestHandoff(from: string) {
    await this.pool.query('SELECT pg_notify($1, $2)', [HANDOFF, from])
  }
  /** The leader steps down: the lock released and its connection closed, the pool kept for the health check until the
   *  process is stopped. A newer epoch already fences anything it still tries to write. */
  async stepDown() {
    const c = this.leader
    if (!c) return
    this.leader = undefined
    try { await c.query('SELECT pg_advisory_unlock($1)', [LOCK]) } finally {
      c.removeAllListeners('error')
      c.removeAllListeners('notification')
      c.release(true)
    }
  }
  async transaction<T>(run: (c: pg.PoolClient) => Promise<T>): Promise<T> {
    if (!this.leader) throw new Rejected('not_ready')
    const c = await this.pool.connect()
    try {
      await c.query('BEGIN')
      const { rows } = await c.query('SELECT epoch FROM multiplayer_leader WHERE id = 1 FOR SHARE')
      if (rows[0].epoch !== this.epoch) throw new Rejected('stale_process')
      const value = await run(c)
      await c.query('COMMIT')
      return value
    } catch (e) {
      await c.query('ROLLBACK')
      throw e
    } finally { c.release() }
  }
  /** Stores a new room; false when its number is held by a live room already, so the caller draws another. */
  async create(s: Snapshot): Promise<boolean> {
    return this.transaction(c => this.insert(c, s))
  }
  /** A new room inside the caller's transaction — a League table stores its room with the fees it takes (SKATGO-204). */
  async insert(c: pg.PoolClient, s: Snapshot): Promise<boolean> {
    await c.query('SELECT pg_advisory_xact_lock($1)', [LOCK + 2])
    await c.query('DELETE FROM multiplayer_rooms WHERE expires_at <= $1', [Date.now()])
    const count = await c.query('SELECT count(*)::int AS count FROM multiplayer_rooms')
    if (count.rows[0].count >= 128) throw new Rejected('room_capacity')
    const { rowCount } = await c.query('INSERT INTO multiplayer_rooms VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING', [s.id, s, s.expiresAt])
    return rowCount === 1
  }
  /** The live rooms an account has a seat in, but `except`. A League table that has ended holds nobody (SKATGO-204), and
   *  a League seat its person left holds them no more (SKATGO-235), though it keeps their name until the next deal. */
  async roomsOf(account: string, except: string | null = null, c: pg.Pool | pg.PoolClient = this.pool): Promise<string[]> {
    const { rows } = await c.query(
      `SELECT id FROM multiplayer_rooms WHERE expires_at > $1 AND snapshot->>'schema' = '3'
         AND id IS DISTINCT FROM $3
         AND NOT coalesce((snapshot->'league'->>'finished')::boolean, false)
         AND EXISTS (SELECT 1 FROM jsonb_array_elements(snapshot->'seats') x
                      WHERE x->>'account' = $2 AND NOT coalesce((x->>'leaving')::boolean, false))
       ORDER BY id`,
      [Date.now(), account, except])
    return rows.map((r) => r.id as string)
  }
  /** The live room an account has a seat in, but `except`; null if none — for "Back to room". */
  async roomOf(account: string, except: string | null = null, c: pg.Pool | pg.PoolClient = this.pool): Promise<string | null> {
    return (await this.roomsOf(account, except, c))[0] ?? null
  }
  async read(id: string): Promise<Snapshot> {
    const { rows } = await this.pool.query('SELECT snapshot FROM multiplayer_rooms WHERE id = $1', [id])
    if (!rows[0]) throw new Rejected('room_not_found')
    assertLive(rows[0].snapshot)
    return rows[0].snapshot
  }
  async all(): Promise<Snapshot[]> {
    const { rows } = await this.pool.query(
      // A table stored by an earlier version of the snapshot is not restored; it expires like any other.
      "SELECT snapshot FROM multiplayer_rooms WHERE expires_at > $1 AND snapshot->>'schema' = '3' ORDER BY id", [Date.now()],
    )
    return rows.map(r => r.snapshot)
  }
  async change<T>(id: string, run: (s: Snapshot, c: pg.PoolClient) => Promise<{ changed: boolean; value: T }> | { changed: boolean; value: T }) {
    return this.transaction(async c => {
      const { rows } = await c.query('SELECT snapshot FROM multiplayer_rooms WHERE id = $1 FOR UPDATE', [id])
      if (!rows[0]) throw new Rejected('room_not_found')
      const s = rows[0].snapshot as Snapshot
      assertLive(s)
      const result = await run(s, c)
      if (result.changed) {
        s.revision++
        await c.query('UPDATE multiplayer_rooms SET snapshot=$2, expires_at=$3 WHERE id=$1', [id, s, s.expiresAt])
      }
      return { snapshot: s, value: result.value }
    })
  }
  async remove(id: string) {
    await this.transaction(c => c.query('DELETE FROM multiplayer_rooms WHERE id=$1 AND expires_at <= $2', [id, Date.now()]))
  }
  /** A room nobody is left in goes at once (SKATGO-163), its number free again. */
  async drop(id: string) {
    await this.transaction(c => c.query('DELETE FROM multiplayer_rooms WHERE id=$1', [id]))
  }
  async close() {
    if (this.leader) {
      await this.leader.query('SELECT pg_advisory_unlock($1)', [LOCK])
      this.leader.release()
      this.leader = undefined
    }
    await this.pool.end()
  }
}
