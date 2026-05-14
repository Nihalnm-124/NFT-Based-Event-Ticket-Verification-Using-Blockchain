// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract EventPass is ERC721, Ownable {

    uint256 public tokenCounter;

    struct PassDetails {
        string eventName;
        string studentName;
    }

    mapping(uint256 => PassDetails) public passInfo;

    constructor()
        ERC721("CollegeEventPass", "CEP")
    {
        tokenCounter = 1;
    }

    function mintPass(
        address student,
        string memory eventName,
        string memory studentName
    ) public {

        uint256 tokenId = tokenCounter;

        _safeMint(student, tokenId);

        passInfo[tokenId] = PassDetails(
            eventName,
            studentName
        );

        tokenCounter++;
    }

    function verifyPass(uint256 tokenId)
        public
        view
        returns (
            string memory,
            string memory,
            address
        )
    {
        require(
            _ownerOf(tokenId) != address(0),
            "Pass does not exist"
        );

        PassDetails memory details = passInfo[tokenId];

        return (
            details.eventName,
            details.studentName,
            ownerOf(tokenId)
        );
    }
}