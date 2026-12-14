-- Posts
CREATE TABLE posts (
    post_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    user_id TEXT NOT NULL
        REFERENCES "user"(id) ON DELETE CASCADE,

    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- Idea contributions
CREATE TABLE idea_contributions (
    contribution_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    post_id BIGINT NOT NULL
        REFERENCES posts(post_id) ON DELETE CASCADE,

    parent_contribution_id BIGINT,

    user_id TEXT NOT NULL
        REFERENCES "user"(id) ON DELETE CASCADE,

    contribution_type VARCHAR(20) NOT NULL
        CHECK (
            contribution_type IN (
                'suggestion',
                'counterpoint',
                'better_idea'
            )
        ),

    content TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (post_id, contribution_id),

    CHECK (
        parent_contribution_id IS NULL
        OR parent_contribution_id <> contribution_id
    ),

    FOREIGN KEY (post_id, parent_contribution_id)
        REFERENCES idea_contributions(post_id, contribution_id)
        ON DELETE CASCADE
);


-- Contribution praises
CREATE TABLE contribution_praises (
    contribution_id BIGINT NOT NULL
        REFERENCES idea_contributions(contribution_id)
        ON DELETE CASCADE,

    user_id TEXT NOT NULL
        REFERENCES "user"(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    PRIMARY KEY (contribution_id, user_id)
);


-- Post praises
CREATE TABLE post_praises (
    post_id BIGINT NOT NULL
        REFERENCES posts(post_id) ON DELETE CASCADE,

    user_id TEXT NOT NULL
        REFERENCES "user"(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    PRIMARY KEY (post_id, user_id)
);


-- Bookmarks
CREATE TABLE bookmarks (
    post_id BIGINT NOT NULL
        REFERENCES posts(post_id) ON DELETE CASCADE,

    user_id TEXT NOT NULL
        REFERENCES "user"(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    PRIMARY KEY (post_id, user_id)
);


-- Indexes
CREATE INDEX idx_posts_user
    ON posts(user_id);

CREATE INDEX idx_contributions_post_type
    ON idea_contributions(post_id, contribution_type);

CREATE INDEX idx_contributions_parent
    ON idea_contributions(parent_contribution_id);

CREATE INDEX idx_contributions_created
    ON idea_contributions(post_id, created_at);

CREATE INDEX idx_contribution_praises_user
    ON contribution_praises(user_id);