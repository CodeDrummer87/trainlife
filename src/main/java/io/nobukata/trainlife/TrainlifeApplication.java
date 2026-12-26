package io.nobukata.trainlife;

import io.nobukata.trainlife.config.StorageProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(StorageProperties.class)
public class TrainlifeApplication {

	public static void main(String[] args) {
		SpringApplication.run(TrainlifeApplication.class, args);
	}

}
