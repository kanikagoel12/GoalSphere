package com.atomberg.goalportal.config;

import com.atomberg.goalportal.entity.*;
import com.atomberg.goalportal.entity.enums.*;
import com.atomberg.goalportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final GoalRepository goalRepository;
    private final QuarterlyUpdateRepository quarterlyUpdateRepository;
    private final CommentRepository commentRepository;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin = userRepository.save(User.builder()
                .name("Admin User").email("admin@atomberg.com")
                .role(UserRole.ADMIN).department("HR").build());

        User manager = userRepository.save(User.builder()
                .name("Sarah Manager").email("sarah.manager@atomberg.com")
                .role(UserRole.MANAGER).department("Engineering").build());

        User john = userRepository.save(User.builder()
                .name("John Employee").email("john.employee@atomberg.com")
                .role(UserRole.EMPLOYEE).manager(manager).department("Engineering").build());

        User priya = userRepository.save(User.builder()
                .name("Priya Employee").email("priya.employee@atomberg.com")
                .role(UserRole.EMPLOYEE).manager(manager).department("Engineering").build());

        User mike = userRepository.save(User.builder()
                .name("Mike Employee").email("mike.employee@atomberg.com")
                .role(UserRole.EMPLOYEE).manager(manager).department("Product").build());

        Goal g1 = goalRepository.save(Goal.builder().employee(john).thrustArea("Revenue Growth")
                .title("Increase Q1 Sales").description("Drive enterprise sales pipeline")
                .unitOfMeasurement(UnitOfMeasurement.PERCENTAGE).target("15%").weightage(30)
                .status(GoalStatus.APPROVED).submitted(true).locked(true).build());

        Goal g2 = goalRepository.save(Goal.builder().employee(john).thrustArea("Customer Success")
                .title("Reduce Churn Rate").description("Improve retention programs")
                .unitOfMeasurement(UnitOfMeasurement.PERCENTAGE).target("5%").weightage(25)
                .status(GoalStatus.APPROVED).submitted(true).locked(true).build());

        Goal g3 = goalRepository.save(Goal.builder().employee(john).thrustArea("Innovation")
                .title("Launch New Feature").description("Ship analytics dashboard v2")
                .unitOfMeasurement(UnitOfMeasurement.TIMELINE).target("Q2 2026").weightage(25)
                .status(GoalStatus.SUBMITTED).submitted(true).locked(false).build());

        Goal g4 = goalRepository.save(Goal.builder().employee(john).thrustArea("Operational Excellence")
                .title("Process Automation").description("Automate reporting workflows")
                .unitOfMeasurement(UnitOfMeasurement.NUMERIC).target("10 processes").weightage(20)
                .status(GoalStatus.DRAFT).submitted(false).locked(false).build());

        goalRepository.save(Goal.builder().employee(priya).thrustArea("Revenue Growth")
                .title("Upsell Existing Accounts").unitOfMeasurement(UnitOfMeasurement.PERCENTAGE)
                .target("20%").weightage(40).status(GoalStatus.APPROVED).submitted(true).locked(true).build());

        goalRepository.save(Goal.builder().employee(priya).thrustArea("Team Development")
                .title("Mentor Juniors").unitOfMeasurement(UnitOfMeasurement.NUMERIC)
                .target("12 sessions").weightage(30).status(GoalStatus.APPROVED).submitted(true).locked(true).build());

        goalRepository.save(Goal.builder().employee(priya).thrustArea("Quality")
                .title("Bug Reduction").unitOfMeasurement(UnitOfMeasurement.PERCENTAGE)
                .target("50%").weightage(30).status(GoalStatus.SUBMITTED).submitted(true).locked(false).build());

        goalRepository.save(Goal.builder().employee(mike).thrustArea("Product")
                .title("User Research").unitOfMeasurement(UnitOfMeasurement.NUMERIC)
                .target("20").weightage(50).status(GoalStatus.DRAFT).build());

        goalRepository.save(Goal.builder().employee(mike).thrustArea("Product")
                .title("Roadmap Delivery").unitOfMeasurement(UnitOfMeasurement.NUMERIC)
                .target("3").weightage(50).status(GoalStatus.DRAFT).build());

        quarterlyUpdateRepository.save(QuarterlyUpdate.builder().goal(g1).quarter(1)
                .achievement("Closed 3 enterprise deals").plannedValue("10%").actualValue("12%")
                .status(CheckinStatus.ON_TRACK).managerFeedback("Great progress").build());

        quarterlyUpdateRepository.save(QuarterlyUpdate.builder().goal(g2).quarter(1)
                .achievement("Churn reduced to 4.2%").plannedValue("5%").actualValue("4.2%")
                .status(CheckinStatus.COMPLETED).managerFeedback("Exceeded target").build());

        commentRepository.save(Comment.builder().goal(g3).author(manager)
                .content("Please increase target specificity.").commentType(CommentType.APPROVAL).build());
    }
}
