-- Sample seed data for demo

INSERT INTO users (id, name, email, role, manager_id, department) VALUES
(1, 'Admin User', 'admin@atomberg.com', 'ADMIN', NULL, 'HR'),
(2, 'Sarah Manager', 'sarah.manager@atomberg.com', 'MANAGER', NULL, 'Engineering'),
(3, 'John Employee', 'john.employee@atomberg.com', 'EMPLOYEE', 2, 'Engineering'),
(4, 'Priya Employee', 'priya.employee@atomberg.com', 'EMPLOYEE', 2, 'Engineering'),
(5, 'Mike Employee', 'mike.employee@atomberg.com', 'EMPLOYEE', 2, 'Product');

SELECT setval('users_id_seq', 5);

INSERT INTO goals (employee_id, thrust_area, title, description, unit_of_measurement, target, weightage, status, submitted, locked) VALUES
(3, 'Revenue Growth', 'Increase Q1 Sales', 'Drive enterprise sales pipeline', 'PERCENTAGE', '15%', 30, 'APPROVED', true, true),
(3, 'Customer Success', 'Reduce Churn Rate', 'Improve retention programs', 'PERCENTAGE', '5%', 25, 'APPROVED', true, true),
(3, 'Innovation', 'Launch New Feature', 'Ship analytics dashboard v2', 'TIMELINE', 'Q2 2026', 25, 'SUBMITTED', true, false),
(3, 'Operational Excellence', 'Process Automation', 'Automate reporting workflows', 'NUMERIC', '10 processes', 20, 'DRAFT', false, false),
(4, 'Revenue Growth', 'Upsell Existing Accounts', 'Cross-sell premium plans', 'PERCENTAGE', '20%', 40, 'APPROVED', true, true),
(4, 'Team Development', 'Mentor Juniors', 'Conduct weekly mentoring sessions', 'NUMERIC', '12 sessions', 30, 'APPROVED', true, true),
(4, 'Quality', 'Bug Reduction', 'Reduce production bugs by half', 'PERCENTAGE', '50%', 30, 'SUBMITTED', true, false),
(5, 'Product', 'User Research', 'Complete 20 user interviews', 'NUMERIC', '20', 50, 'DRAFT', false, false),
(5, 'Product', 'Roadmap Delivery', 'Ship 3 major features', 'NUMERIC', '3', 50, 'DRAFT', false, false);

INSERT INTO quarterly_updates (goal_id, quarter, achievement, planned_value, actual_value, status, manager_feedback) VALUES
(1, 1, 'Closed 3 enterprise deals', '10%', '12%', 'ON_TRACK', 'Great progress, keep momentum'),
(1, 2, NULL, '15%', NULL, 'NOT_STARTED', NULL),
(2, 1, 'Churn reduced to 4.2%', '5%', '4.2%', 'COMPLETED', 'Exceeded target'),
(5, 1, 'Upsold 5 accounts', '15%', '18%', 'ON_TRACK', 'Excellent work'),
(6, 1, 'Completed 4 sessions', '3', '4', 'ON_TRACK', NULL);

INSERT INTO comments (goal_id, author_id, content, comment_type) VALUES
(3, 2, 'Please increase target specificity for timeline goal.', 'APPROVAL'),
(7, 2, 'Weightage distribution looks good.', 'APPROVAL');

INSERT INTO audit_logs (entity_type, entity_id, action, performed_by, details) VALUES
('GOAL', 1, 'APPROVED', 2, 'Goals approved for Q1'),
('GOAL', 3, 'SUBMITTED', 3, 'Employee submitted goals'),
('GOAL', 7, 'SUBMITTED', 4, 'Employee submitted goals');
