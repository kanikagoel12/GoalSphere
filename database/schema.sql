-- Goal Setting & Tracking Portal - PostgreSQL Schema

CREATE TYPE user_role AS ENUM ('EMPLOYEE', 'MANAGER', 'ADMIN');
CREATE TYPE goal_status AS ENUM ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED');
CREATE TYPE unit_of_measurement AS ENUM ('NUMERIC', 'PERCENTAGE', 'TIMELINE', 'ZERO_BASED');
CREATE TYPE checkin_status AS ENUM ('NOT_STARTED', 'ON_TRACK', 'COMPLETED');
CREATE TYPE comment_type AS ENUM ('APPROVAL', 'CHECKIN', 'GENERAL');

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    role user_role NOT NULL,
    manager_id BIGINT REFERENCES users(id),
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE goals (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL REFERENCES users(id),
    thrust_area VARCHAR(150) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    unit_of_measurement unit_of_measurement NOT NULL,
    target VARCHAR(100) NOT NULL,
    weightage INTEGER NOT NULL CHECK (weightage >= 10 AND weightage <= 100),
    status goal_status NOT NULL DEFAULT 'DRAFT',
    submitted BOOLEAN DEFAULT FALSE,
    locked BOOLEAN DEFAULT FALSE,
    manager_comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quarterly_updates (
    id BIGSERIAL PRIMARY KEY,
    goal_id BIGINT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
    quarter INTEGER NOT NULL CHECK (quarter BETWEEN 1 AND 4),
    achievement VARCHAR(500),
    planned_value VARCHAR(100),
    actual_value VARCHAR(100),
    status checkin_status NOT NULL DEFAULT 'NOT_STARTED',
    manager_feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (goal_id, quarter)
);

CREATE TABLE comments (
    id BIGSERIAL PRIMARY KEY,
    goal_id BIGINT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
    author_id BIGINT NOT NULL REFERENCES users(id),
    content TEXT NOT NULL,
    comment_type comment_type NOT NULL DEFAULT 'GENERAL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    entity_type VARCHAR(50) NOT NULL,
    entity_id BIGINT NOT NULL,
    action VARCHAR(50) NOT NULL,
    performed_by BIGINT REFERENCES users(id),
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_goals_employee ON goals(employee_id);
CREATE INDEX idx_goals_status ON goals(status);
CREATE INDEX idx_quarterly_goal ON quarterly_updates(goal_id);
CREATE INDEX idx_users_manager ON users(manager_id);
