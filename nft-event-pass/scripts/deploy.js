async function main() {

    const EventPass = await ethers.getContractFactory("EventPass");

    const eventPass = await EventPass.deploy();

    await eventPass.waitForDeployment();

    console.log("Contract deployed to:", await eventPass.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});