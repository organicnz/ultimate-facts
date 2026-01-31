-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE claim_tags ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Claims policies
CREATE POLICY "Anyone can view approved claims" ON claims FOR SELECT USING (status = 'approved' OR user_id = auth.uid());
CREATE POLICY "Authenticated users can create claims" ON claims FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own claims" ON claims FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Moderators can update any claim" ON claims FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('moderator', 'admin'))
);

-- Responses policies
CREATE POLICY "Anyone can view responses to approved claims" ON responses FOR SELECT USING (
    EXISTS (SELECT 1 FROM claims WHERE id = claim_id AND status = 'approved')
);
CREATE POLICY "Authenticated users can create responses" ON responses FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own responses" ON responses FOR UPDATE USING (auth.uid() = user_id);

-- Sources policies
CREATE POLICY "Anyone can view sources" ON sources FOR SELECT USING (true);
CREATE POLICY "Users can add sources to own responses" ON sources FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM responses WHERE id = response_id AND user_id = auth.uid())
);

-- Votes policies
CREATE POLICY "Anyone can view votes" ON votes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can vote" ON votes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own votes" ON votes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own votes" ON votes FOR DELETE USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Anyone can view comments" ON comments FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create comments" ON comments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own comments" ON comments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own comments" ON comments FOR DELETE USING (auth.uid() = user_id);

-- Tags policies
CREATE POLICY "Anyone can view tags" ON tags FOR SELECT USING (true);
CREATE POLICY "Admins can manage tags" ON tags FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Claim tags policies
CREATE POLICY "Anyone can view claim tags" ON claim_tags FOR SELECT USING (true);
CREATE POLICY "Users can tag own claims" ON claim_tags FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM claims WHERE id = claim_id AND user_id = auth.uid())
);
