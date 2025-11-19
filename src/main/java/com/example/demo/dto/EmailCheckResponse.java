package com.example.demo.dto;


public class EmailCheckResponse {
    private boolean exists;

    public EmailCheckResponse() {}

    public EmailCheckResponse(boolean exists) {
        this.exists = exists;
    }

    public boolean isExists() {
        return exists;
    }

    public void setExists(boolean exists) {
        this.exists = exists;
    }
}
