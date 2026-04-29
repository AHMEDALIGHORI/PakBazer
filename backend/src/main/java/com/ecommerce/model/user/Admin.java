package com.ecommerce.model.user;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("ADMIN")
public class Admin extends User {

    private String department;

    @Override
    public String getRole() { return "ROLE_ADMIN"; }

    @Override
    public boolean hasAdminAccess() { return true; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
}
