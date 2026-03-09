package com.backend.MovieTicketBooking;

import com.backend.MovieTicketBooking.entity.User;
import com.backend.MovieTicketBooking.enums.Roles;
import com.backend.MovieTicketBooking.repository.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MovieTicketBookingApplication {

	public static void main(String[] args) {
		SpringApplication.run(MovieTicketBookingApplication.class, args);
	}

	@Bean
	CommandLineRunner createAdmin(UserRepo repo, PasswordEncoder encoder) {
		return args -> {

			if(repo.findByUsername("admin").isEmpty()){

				User admin = User.builder()
						.username("admin")
						.password(encoder.encode("admin123"))
						.role(Roles.ADMIN)
						.build();

				repo.save(admin);
			}
		};
	}

}