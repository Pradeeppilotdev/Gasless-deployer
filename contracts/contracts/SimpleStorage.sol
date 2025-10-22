// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title SimpleStorage
 * @dev A simple storage contract for testing gasless deployments
 */
contract SimpleStorage {
    uint256 public storedData;
    
    event DataStored(uint256 indexed value);
    
    /**
     * @dev Store a value in the contract
     * @param x The value to store
     */
    function set(uint256 x) public {
        storedData = x;
        emit DataStored(x);
    }
    
    /**
     * @dev Retrieve the stored value
     * @return The stored value
     */
    function get() public view returns (uint256) {
        return storedData;
    }
    
    /**
     * @dev Increment the stored value by 1
     */
    function increment() public {
        storedData += 1;
        emit DataStored(storedData);
    }
    
    /**
     * @dev Reset the stored value to 0
     */
    function reset() public {
        storedData = 0;
        emit DataStored(0);
    }
}
