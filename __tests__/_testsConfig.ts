// The logic in this file is going to be executed before the tests are run.
// We want global errors and warnings logged in the console to lead to failed tests.
global.console.error = global.console.warn = function (message: string | Error): Error {
    throw message instanceof Error ? message : new Error(message);
};

jest.retryTimes(0);
