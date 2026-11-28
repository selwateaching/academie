"""Base de données d'AutomaLab (SQLAlchemy Core).

PostgreSQL sur Render (DATABASE_URL), SQLite en local si la variable est absente.
"""
import os

from sqlalchemy import (Boolean, Column, DateTime, Float, ForeignKey, Integer, MetaData, String, Table, Text,
                        UniqueConstraint, create_engine)

metadata = MetaData()

orgs = Table(
    "orgs", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("name", String(120), nullable=False),
    Column("code", String(24), nullable=False, unique=True),     # code d'invitation donné aux apprenants
    Column("seats", Integer, nullable=False, default=0),         # 0 = illimité
    Column("created_at", DateTime, nullable=False),
)
users = Table(
    "users", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("email", String(254), nullable=False, unique=True),
    Column("name", String(80), nullable=False),
    Column("pw_hash", String(300), nullable=False),
    Column("role", String(12), nullable=False, default="learner"),   # learner | admin
    Column("org_id", Integer, ForeignKey("orgs.id", ondelete="SET NULL"), nullable=True, index=True),
    Column("plan", String(40), nullable=False, default="free"),      # free | make | n8n | expert (liste séparée par des virgules)
    Column("created_at", DateTime, nullable=False),
    Column("last_seen", DateTime, nullable=True),
)
progress = Table(
    "progress", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("ex_id", String(48), primary_key=True),
    Column("solved", Boolean, nullable=False, default=False),
    Column("attempts", Integer, nullable=False, default=0),
    Column("best", Float, nullable=False, default=0),
    Column("hints", Integer, nullable=False, default=0),
    Column("xp", Integer, nullable=False, default=0),
    Column("last_ts", Integer, nullable=False, default=0),
    Column("needs_review", Boolean, nullable=False, default=False),   # dernière tentative ratée → file de révision
)
lessons_done = Table(
    "lessons_done", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("lesson_id", String(32), primary_key=True),
    Column("ts", DateTime, nullable=False),
)
activity = Table(
    "activity", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("day", String(10), primary_key=True),
    Column("xp", Integer, nullable=False, default=0),
    Column("n", Integer, nullable=False, default=0),
)
badges = Table(
    "badges", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("badge", String(32), primary_key=True),
    Column("ts", DateTime, nullable=False),
)
exam_attempts = Table(
    "exam_attempts", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    Column("track", String(8), nullable=False),
    Column("ex_ids", Text, nullable=False),
    Column("started_at", DateTime, nullable=False),
    Column("submitted_at", DateTime, nullable=True),
    Column("score", Integer, nullable=True),
    Column("passed", Boolean, nullable=True),
)
certificates = Table(
    "certificates", metadata,
    Column("code", String(20), primary_key=True),
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    Column("track", String(8), nullable=False),     # fond | n8n | make | miss | ia | all
    Column("holder", String(80), nullable=False),
    Column("score", Integer, nullable=False, default=0),
    Column("issued_at", DateTime, nullable=False),
    UniqueConstraint("user_id", "track", name="uq_cert_user_track"),
)
notes = Table(
    "notes", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("lesson_id", String(32), primary_key=True),
    Column("text", Text, nullable=False),
    Column("updated_at", DateTime, nullable=False),
)
coach_usage = Table(
    "coach_usage", metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("day", String(10), primary_key=True),
    Column("n", Integer, nullable=False, default=0),
)
projects = Table(  # projets remis par les apprenants (espace projets / portfolio)
    "projects", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    Column("mission", String(48), nullable=False),          # id de recette, « final » ou « libre »
    Column("title", String(120), nullable=False),
    Column("platform", String(10), nullable=False),
    Column("description", Text, nullable=False),
    Column("link", String(300), nullable=True),
    Column("status", String(12), nullable=False, default="submitted"),   # submitted | validated | revision
    Column("score", Integer, nullable=True),
    Column("feedback", Text, nullable=True),
    Column("created_at", DateTime, nullable=False),
    Column("reviewed_at", DateTime, nullable=True),
)
payments = Table(
    "payments", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    Column("provider", String(10), nullable=False),            # stripe | chargily
    Column("plan", String(10), nullable=False),
    Column("amount", Integer, nullable=False),                 # euros (stripe) ou dinars (chargily)
    Column("currency", String(3), nullable=False),
    Column("ext_id", String(120), nullable=True),              # identifiant de session / checkout chez le prestataire
    Column("status", String(10), nullable=False, default="pending"),   # pending | paid | failed
    Column("created_at", DateTime, nullable=False),
    Column("paid_at", DateTime, nullable=True),
)
pw_requests = Table(
    "pw_requests", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("email", String(254), nullable=False),
    Column("created_at", DateTime, nullable=False),
)
messages = Table(
    "messages", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("name", String(80), nullable=False),
    Column("email", String(254), nullable=False),
    Column("body", Text, nullable=False),
    Column("created_at", DateTime, nullable=False),
)


def normalize_url(url):
    """Render fournit postgres:// ou postgresql:// ; on impose le pilote psycopg2 (installé), car SQLAlchemy 2.1 choisirait psycopg 3."""
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg2://" + url[len(prefix):]
    return url


def make_engine(url=None):
    url = normalize_url(url or os.environ.get("DATABASE_URL") or "")
    if not url:
        path = os.environ.get("AUTOMA_DB", os.path.join(os.path.dirname(os.path.abspath(__file__)), "automa.db"))
        url = "sqlite:///" + path
    kwargs = {"pool_pre_ping": True}
    if url.startswith("sqlite"):
        kwargs["connect_args"] = {"check_same_thread": False}
    engine = create_engine(url, **kwargs)
    metadata.create_all(engine)
    return engine
