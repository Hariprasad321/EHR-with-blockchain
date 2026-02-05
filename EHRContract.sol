// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract EHR {
    mapping(address => string) private ehrData;

    // Event to notify when data is updated
    event EHRUpdated(address indexed user, string data);

    // Set EHR data for the user
    function setEHR(string memory data) public {
        ehrData[msg.sender] = data;
        emit EHRUpdated(msg.sender, data);
    }

    // Get EHR data of the user
    function getEHR() public view returns (string memory) {
        return ehrData[msg.sender];
    }
}
