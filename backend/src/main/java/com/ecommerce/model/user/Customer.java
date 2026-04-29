package com.ecommerce.model.user;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("CUSTOMER")
public class Customer extends User {

    private String address;
    private String phone;

    @Override
    public String getRole() { return "ROLE_USER"; }

    @Override
    public boolean hasAdminAccess() { return false; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
}
