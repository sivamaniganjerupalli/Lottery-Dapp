// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Lottery {
    address public manager;
    address payable[] public players;
    address payable public winner;

    constructor() {
        manager = msg.sender;
    }

    function participate() public payable {
        require(msg.value >= 1 ether, "Please pay at least 1 ether");
        players.push(payable(msg.sender));
    }

    function getBalance() public view returns (uint) {
        require(msg.sender == manager, "You are not allowed");
        return address(this).balance;
    }

    function random() internal view returns (uint) {
        return uint(keccak256(abi.encodePacked(block.timestamp, players.length, block.prevrandao)));
    }

    function pickWinner() public {
        require(msg.sender == manager, "You are not allowed");
        require(players.length >= 3, "Not enough players");

        uint index = random() % players.length;
        winner = players[index];
        winner.transfer(address(this).balance);

        // Reset the lottery
        delete players;
    }

    function getPlayers() public view returns (address payable[] memory) {
        return players;
    }
}
