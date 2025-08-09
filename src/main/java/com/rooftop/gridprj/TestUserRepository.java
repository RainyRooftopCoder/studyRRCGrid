package com.rooftop.gridprj;

import com.rooftop.gridprj.entity.TestUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TestUserRepository extends JpaRepository<TestUser, Long> {

}
