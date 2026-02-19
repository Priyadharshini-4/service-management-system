package com.example.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*") // allow React connection
public class ServiceController {

    @Autowired
    private ServiceRepository repository;

    // GET all services
    @GetMapping
    public List<Service> getAllServices() {
        return repository.findAll();
    }

    // GET service by id
    @GetMapping("/{id}")
    public Service getServiceById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // CREATE new service
    @PostMapping
    public Service createService(@RequestBody Service service) {
        return repository.save(service);
    }

    // UPDATE service
    @PutMapping("/{id}")
    public Service updateService(@PathVariable Long id, @RequestBody Service serviceDetails) {

        Service service = repository.findById(id).orElse(null);

        if (service != null) {
            service.setCategory(serviceDetails.getCategory());
            service.setServiceName(serviceDetails.getServiceName());
            service.setPrice(serviceDetails.getPrice());
            return repository.save(service);
        }

        return null;
    }

    // DELETE service
    @DeleteMapping("/{id}")
    public void deleteService(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
