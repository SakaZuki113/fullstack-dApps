// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SimpleStorage {
    uint256 private storedValue;
    address public owner;

    event ValueUpdated(uint256 newValue);
    event OwnSet(address indexed owner);

    modifier OwnMess() {
        require(msg.sender == owner, "Your not a owner");
        _;
    }
    constructor(){
        owner = msg.sender;
        emit OwnSet(owner);
    }
    function setValue(uint256 _value) public {
        storedValue = _value;
        emit ValueUpdated(_value);
    }

    function getValue() public view returns (uint256) {
        return storedValue;
    }
}