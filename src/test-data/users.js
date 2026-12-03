const validUsers = [
    {
        username: "standard_user",
        password: "secret_sauce"
    },
    {
        username: "performance_glitch_user",
        password: "secret_sauce"
    },
    {
        username: "visual_user",
        password: "secret_sauce"
    },
]

const invalidUsers = [
    {
        username: "locked_out_user",
        password: "secret_sauce"
    },
]
const problemUsers = [

    {
        username: "problem_user",
        password: "secret_sauce"
    },
    {
        username: "error_user",
        password: "secret_sauce"
    },
]

const caseUserTest = {
    "login success": {
        id: "TC-001",
        username: "standard_user",
        password: "secret_sauce",
        loginUrl: false,
        expectedErrorMessage: ""
    },
    "empty username and empty password": {
        id: "TC-002",
        username: "",
        password: "",
        loginUrl: true,
        expectedErrorMessage: "Username is required"
    },
    "empty username and valid password": {
        id: "TC-003",
        username: "",
        password: "secret_sauce",
        loginUrl: true,
        expectedErrorMessage: "Username is required"
    },
    "valid username and empty password": {
        id: "TC-004",
        username: "standard_user",
        password: "",
        loginUrl: true,
        expectedErrorMessage: "Password is required"
    },
    "valid username and invalid password": {
        id: "TC-005",
        username: "standard_user",
        password: "wrong_pass",
        loginUrl: true,
        expectedErrorMessage: "Username and password do not match"
    },
    "invalid username and valid password": {
        id: "TC-006",
        username: "unknown_user",
        password: "secret_sauce",
        loginUrl: true,
        expectedErrorMessage: "Username and password do not match"
    },
    "locked-out user": {
        id: "TC-007",
        username: "locked_out_user",
        password: "secret_sauce",
        loginUrl: true,
        expectedErrorMessage: "has been locked out"
    },
    "Username with uppercase letter": {
        id: "TC-008",
        username: "Standard_user",
        password: "secret_sauce",
        loginUrl: true,
        expectedErrorMessage: "Username and password do not match"
    },
    "Username with trailing space": {
        id: "TC-009",
        username: "standard_user ",
        password: "secret_sauce",
        loginUrl: true,
        expectedErrorMessage: "Username and password do not match"
    },
}



module.exports = {
    validUsers,
    invalidUsers,
    problemUsers,
    caseUserTest
}