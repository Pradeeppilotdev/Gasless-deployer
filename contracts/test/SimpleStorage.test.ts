import { ethers } from "hardhat";
import { expect } from "chai";

describe("SimpleStorage", function () {
  let simpleStorage: any;
  let owner: any;
  let addr1: any;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    
    const SimpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorageFactory.deploy();
    await simpleStorage.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should deploy successfully", async function () {
      expect(await simpleStorage.getAddress()).to.be.properAddress;
    });

    it("Should initialize with storedData = 0", async function () {
      expect(await simpleStorage.get()).to.equal(0);
    });
  });

  describe("Storage Operations", function () {
    it("Should store and retrieve data correctly", async function () {
      const testValue = 42;
      
      await simpleStorage.set(testValue);
      expect(await simpleStorage.get()).to.equal(testValue);
    });

    it("Should emit DataStored event when setting value", async function () {
      const testValue = 123;
      
      await expect(simpleStorage.set(testValue))
        .to.emit(simpleStorage, "DataStored")
        .withArgs(testValue);
    });

    it("Should increment stored value", async function () {
      await simpleStorage.set(10);
      await simpleStorage.increment();
      expect(await simpleStorage.get()).to.equal(11);
    });

    it("Should reset stored value to 0", async function () {
      await simpleStorage.set(100);
      await simpleStorage.reset();
      expect(await simpleStorage.get()).to.equal(0);
    });

    it("Should allow multiple operations", async function () {
      await simpleStorage.set(5);
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.set(20);
      expect(await simpleStorage.get()).to.equal(20);
    });
  });

  describe("Access Control", function () {
    it("Should allow anyone to call set, get, increment, and reset", async function () {
      await simpleStorage.connect(addr1).set(50);
      expect(await simpleStorage.connect(addr1).get()).to.equal(50);
      
      await simpleStorage.connect(addr1).increment();
      expect(await simpleStorage.connect(addr1).get()).to.equal(51);
      
      await simpleStorage.connect(addr1).reset();
      expect(await simpleStorage.connect(addr1).get()).to.equal(0);
    });
  });
});
