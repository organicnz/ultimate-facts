-- Function to update claim score based on votes
CREATE OR REPLACE FUNCTION update_claim_score()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE claims
    SET score = (
        SELECT COALESCE(SUM(
            CASE 
                WHEN u.reputation > 1000 THEN v.vote * 1.5
                ELSE v.vote
            END
        ), 0)
        FROM votes v
        LEFT JOIN users u ON v.user_id = u.id
        WHERE v.votable_type = 'claim' AND v.votable_id = NEW.votable_id
    )
    WHERE id = NEW.votable_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_claim_score_trigger
AFTER INSERT OR UPDATE OR DELETE ON votes
FOR EACH ROW
WHEN (NEW.votable_type = 'claim' OR OLD.votable_type = 'claim')
EXECUTE FUNCTION update_claim_score();

-- Function to update response score
CREATE OR REPLACE FUNCTION update_response_score()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE responses
    SET score = (
        SELECT COALESCE(SUM(
            CASE 
                WHEN u.reputation > 1000 THEN v.vote * 1.5
                ELSE v.vote
            END
        ), 0)
        FROM votes v
        LEFT JOIN users u ON v.user_id = u.id
        WHERE v.votable_type = 'response' AND v.votable_id = NEW.votable_id
    )
    WHERE id = NEW.votable_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_response_score_trigger
AFTER INSERT OR UPDATE OR DELETE ON votes
FOR EACH ROW
WHEN (NEW.votable_type = 'response' OR OLD.votable_type = 'response')
EXECUTE FUNCTION update_response_score();

-- Function to update comment score
CREATE OR REPLACE FUNCTION update_comment_score()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE comments
    SET score = (
        SELECT COALESCE(SUM(vote), 0)
        FROM votes
        WHERE votable_type = 'comment' AND votable_id = NEW.votable_id
    )
    WHERE id = NEW.votable_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_comment_score_trigger
AFTER INSERT OR UPDATE OR DELETE ON votes
FOR EACH ROW
WHEN (NEW.votable_type = 'comment' OR OLD.votable_type = 'comment')
EXECUTE FUNCTION update_comment_score();

-- Function to update user reputation
CREATE OR REPLACE FUNCTION update_user_reputation()
RETURNS TRIGGER AS $$
BEGIN
    -- Update reputation based on upvotes received
    UPDATE users
    SET reputation = (
        SELECT COALESCE(SUM(
            CASE 
                WHEN v.vote = 1 THEN 10
                WHEN v.vote = -1 THEN -2
                ELSE 0
            END
        ), 0)
        FROM votes v
        WHERE v.votable_id IN (
            SELECT id FROM claims WHERE user_id = users.id
            UNION ALL
            SELECT id FROM responses WHERE user_id = users.id
            UNION ALL
            SELECT id FROM comments WHERE user_id = users.id
        )
    )
    WHERE id = (
        SELECT user_id FROM claims WHERE id = NEW.votable_id
        UNION ALL
        SELECT user_id FROM responses WHERE id = NEW.votable_id
        UNION ALL
        SELECT user_id FROM comments WHERE id = NEW.votable_id
        LIMIT 1
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_user_reputation_trigger
AFTER INSERT OR UPDATE ON votes
FOR EACH ROW
EXECUTE FUNCTION update_user_reputation();

-- Function to increment view count
CREATE OR REPLACE FUNCTION increment_view_count(claim_uuid UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE claims
    SET view_count = view_count + 1
    WHERE id = claim_uuid;
END;
$$ LANGUAGE plpgsql;
