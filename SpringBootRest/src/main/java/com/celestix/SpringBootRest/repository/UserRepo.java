package com.celestix.SpringBootRest.repository;
import com.celestix.SpringBootRest.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<User,Integer>{
    User findByUsername(String username);

}
