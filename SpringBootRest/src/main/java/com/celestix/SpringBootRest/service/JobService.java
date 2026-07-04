package com.celestix.SpringBootRest.service;

import com.celestix.SpringBootRest.model.JobPost;
import com.celestix.SpringBootRest.repository.JobRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class JobService {
    @Autowired
    JobRepo jobRepo;

    public void addJob(JobPost jobpost){
       jobRepo.save(jobpost);
    }

    public List<JobPost> getAllJobs(){
       return jobRepo.findAll();
    }


    public JobPost getJob(int postID) {
        return jobRepo.findById(postID).orElse(new JobPost());
    }


    public void updateJob(JobPost job) {
        jobRepo.save(job);
    }

    public void deleteJob(int postId) {
        jobRepo.deleteById(postId);
    }
    public List<JobPost> search(String keyword){
        return jobRepo.findByPostProfileContainingOrPostDescContaining(keyword,keyword);
    }

    public void load() {
        List<JobPost> jobs = new ArrayList<>(

                Arrays.asList(

                        new JobPost(1, "Java Developer", "Must have good experience in core Java and advanced Java", 2,

                                List.of("Core Java", "J2EE", "Spring Boot", "Hibernate")),





                        new JobPost(2, "Frontend Developer", "Experience in building responsive web applications using React", 3,

                                List.of("HTML", "CSS", "JavaScript", "React")),





                        new JobPost(3, "Data Scientist", "Strong background in machine learning and data analysis", 4,

                                List.of("Python", "Machine Learning", "Data Analysis")),





                        new JobPost(4, "Network Engineer", "Design and implement computer networks for efficient data communication", 5,

                                List.of("Networking", "Cisco", "Routing", "Switching")),





                        new JobPost(5, "Mobile App Developer", "Experience in mobile app development for iOS and Android", 3,

                                List.of("iOS Development", "Android Development", "Mobile App"))

                )

        );
        jobRepo.saveAll(jobs);
    }
}
