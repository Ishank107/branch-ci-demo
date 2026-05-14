const message = require('./app');

test('Check message output', () => {
    expect(message()).toBe("Branch CI Working");
});