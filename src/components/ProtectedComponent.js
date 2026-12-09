// components/ProtectedComponent.js
import React from "react";
import AuthService from "../services/AuthService";

const ProtectedComponent = () => {
  return (
    <div>
      <h2>Protected Component</h2>
      {AuthService.getUser() && (
        <p>Welcome, {AuthService.getUser().username}!</p>
      )}
    </div>
  );
};

export default ProtectedComponent;