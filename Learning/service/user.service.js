export const getUsersFromDB = () => {
    try {
        const users = [
            {
                name: "talha",
                age: 18,
            },
            {
                name: "owais",
                age: 18,
            },
            {
                name: "abeer",
                age: 19
            },
        ]

        return users;

    } catch (error) {
        return {success: false}
    }
}