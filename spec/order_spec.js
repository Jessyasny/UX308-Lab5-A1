import { handleInput, clearInput } from '../Order.js';

describe("Tests all stages of an order", function () {
    beforeEach(function () {
        clearInput();
    });
    it("test hello", function () {
        const aResults = handleInput("hello");
        expect(aResults[0]).toBe("Welcome to Coffee shop.");
    });
    it("test yes", function () {
        handleInput("hello");
        const aResults = handleInput("yes");
        expect(aResults[0]).toBe("Awesome! We'll start making that for you.");
    });
    it("test no", function () {
        handleInput("hello");
        const aResults = handleInput("no");
        expect(aResults[0]).toBe("Come back and order a drink another day!");
    });
});

