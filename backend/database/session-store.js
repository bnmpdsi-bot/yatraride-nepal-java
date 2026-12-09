
const session = require("express-session");
const db = require("./db");

class SQLiteSessionStore extends session.Store {
    constructor() {
        super();

        db.exec(`
            CREATE TABLE IF NOT EXISTS sessions (
                sid TEXT PRIMARY KEY,
                sess TEXT NOT NULL,
                expired_at INTEGER NOT NULL
            )
        `);

        this.getStatement = db.prepare(`
            SELECT sess FROM sessions
            WHERE sid = ? AND expired_at > ?
        `);

        this.setStatement = db.prepare(`
            INSERT INTO sessions (sid, sess, expired_at)
            VALUES (?, ?, ?)
            ON CONFLICT(sid) DO UPDATE SET
                sess = excluded.sess,
                expired_at = excluded.expired_at
        `);

        this.destroyStatement = db.prepare(`
            DELETE FROM sessions WHERE sid = ?
        `);

        this.cleanupStatement = db.prepare(`
            DELETE FROM sessions WHERE expired_at <= ?
        `);
    }

    get(sid, callback) {
        try {
            const row = this.getStatement.get(sid, Date.now());
            callback(null, row ? JSON.parse(row.sess) : null);
        } catch (error) {
            callback(error);
        }
    }

    set(sid, sess, callback = () => {}) {
        try {
            const expires = sess.cookie?.expires
                ? new Date(sess.cookie.expires).getTime()
                : Date.now() + 60 * 60 * 1000;

            this.setStatement.run(
                sid,
                JSON.stringify(sess),
                expires
            );

            callback(null);
        } catch (error) {
            callback(error);
        }
    }

    destroy(sid, callback = () => {}) {
        try {
            this.destroyStatement.run(sid);
            callback(null);
        } catch (error) {
            callback(error);
        }
    }

    touch(sid, sess, callback = () => {}) {
        this.set(sid, sess, callback);
    }

    cleanup() {
        this.cleanupStatement.run(Date.now());
    }
}

module.exports = SQLiteSessionStore;
