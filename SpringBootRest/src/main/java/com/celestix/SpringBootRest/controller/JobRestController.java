package com.celestix.SpringBootRest.controller;

import com.celestix.SpringBootRest.model.JobPost;
import com.celestix.SpringBootRest.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class JobRestController {
    @Autowired
    private JobService service;

    @GetMapping("jobPosts")
    public List<JobPost> getAlljobs(){
        return service.getAllJobs();
    }
    @GetMapping("jobPost/{postID}")
    public JobPost getJob(@PathVariable("postID") int ID){
        return service.getJob(ID);
    }
    @PostMapping("jobPost")
    public JobPost addJob(@RequestBody JobPost job){
        service.addJob(job);
        return service.getJob(job.getPostID());
    }

    @PutMapping("jobPost")
    public JobPost updateJob(@RequestBody JobPost job){
        service.updateJob(job);
        return service.getJob(job.getPostID());
    }

    @DeleteMapping("jobPost/{postID}")
    public String deleteJob(@PathVariable("postID") int ID){
        service.deleteJob(ID);
        return "Deleted Successfully";
    }
    @GetMapping("load")
    public String load(){
        service.load();
        return "success";
    }
    @GetMapping("jobPosts/keyword/{keyword}")
    public List<JobPost> searchByKeyword(@PathVariable("keyword") String keyword){
        return service.search(keyword);
    }


}
