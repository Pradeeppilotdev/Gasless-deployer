// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title Paymaster
 * @dev A simple paymaster contract for sponsoring gas fees
 * @notice This is a demo implementation for the hackathon
 */
contract Paymaster is Ownable, ReentrancyGuard {
    uint256 public constant VALID_TIMESTAMP_OFFSET = 300; // 5 minutes
    
    mapping(address => bool) public authorizedUsers;
    mapping(address => uint256) public userSpending;
    
    uint256 public maxSpendingPerUser = 0.1 ether; // Maximum spending per user
    uint256 public totalSpent;
    
    event UserAuthorized(address indexed user);
    event UserDeauthorized(address indexed user);
    event GasSponsored(address indexed user, uint256 amount);
    event MaxSpendingUpdated(uint256 newMaxSpending);
    
    constructor() Ownable(msg.sender) {}
    
    /**
     * @dev Authorize a user for gas sponsorship
     * @param user The address to authorize
     */
    function authorizeUser(address user) external onlyOwner {
        authorizedUsers[user] = true;
        emit UserAuthorized(user);
    }
    
    /**
     * @dev Deauthorize a user
     * @param user The address to deauthorize
     */
    function deauthorizeUser(address user) external onlyOwner {
        authorizedUsers[user] = false;
        emit UserDeauthorized(user);
    }
    
    /**
     * @dev Update maximum spending per user
     * @param newMaxSpending The new maximum spending amount
     */
    function updateMaxSpending(uint256 newMaxSpending) external onlyOwner {
        maxSpendingPerUser = newMaxSpending;
        emit MaxSpendingUpdated(newMaxSpending);
    }
    
    /**
     * @dev Validate a user operation for sponsorship
     * @param userOp The user operation to validate
     * @param userOpHash The hash of the user operation
     * @param maxCost The maximum cost to sponsor
     * @return context The validation context
     * @return validationData The validation data
     */
    function validatePaymasterUserOp(
        UserOperation calldata userOp,
        bytes32 userOpHash,
        uint256 maxCost
    ) external view returns (bytes memory context, uint256 validationData) {
        require(authorizedUsers[userOp.sender], "User not authorized");
        require(userSpending[userOp.sender] + maxCost <= maxSpendingPerUser, "Exceeds spending limit");
        
        // Check timestamp validity
        uint256 validUntil = block.timestamp + VALID_TIMESTAMP_OFFSET;
        uint256 validAfter = block.timestamp;
        
        validationData = (uint256(validUntil) << 160) | (uint256(validAfter) << 160);
        context = abi.encode(userOp.sender, maxCost);
    }
    
    /**
     * @dev Post-operation validation
     * @param context The context from validatePaymasterUserOp
     * @param actualGasCost The actual gas cost
     */
    function postOp(
        PostOpMode mode,
        bytes calldata context,
        uint256 actualGasCost
    ) external {
        (address user, uint256 maxCost) = abi.decode(context, (address, uint256));
        
        userSpending[user] += actualGasCost;
        totalSpent += actualGasCost;
        
        emit GasSponsored(user, actualGasCost);
    }
    
    /**
     * @dev Withdraw funds from the paymaster
     * @param amount The amount to withdraw
     */
    function withdraw(uint256 amount) external onlyOwner nonReentrant {
        require(address(this).balance >= amount, "Insufficient balance");
        payable(owner()).transfer(amount);
    }
    
    /**
     * @dev Deposit funds to the paymaster
     */
    function deposit() external payable {
        // Accept ETH deposits
    }
    
    /**
     * @dev Get user spending information
     * @param user The user address
     * @return spent The amount spent by the user
     * @return remaining The remaining spending allowance
     */
    function getUserSpending(address user) external view returns (uint256 spent, uint256 remaining) {
        spent = userSpending[user];
        remaining = maxSpendingPerUser > spent ? maxSpendingPerUser - spent : 0;
    }
}

// UserOperation struct for ERC-4337 compatibility
struct UserOperation {
    address sender;
    uint256 nonce;
    bytes initCode;
    bytes callData;
    uint256 callGasLimit;
    uint256 verificationGasLimit;
    uint256 preVerificationGas;
    uint256 maxFeePerGas;
    uint256 maxPriorityFeePerGas;
    bytes paymasterAndData;
    bytes signature;
}

enum PostOpMode {
    opSucceeded,
    opReverted,
    postOpReverted
}
