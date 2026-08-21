function findDuplicates(numbers) {
    const duplicates = [];

    for (let i = 0; i < numbers.length; i++) {
        for (let j = 0; j < numbers.length; j++) {
            if (i !== j && numbers[i] === numbers[j]) {
                if (!duplicates.includes(numbers[i])) {
                    duplicates.push(numbers[i]);
                }
            }
        }
    }

    return duplicates;
}

function searchUsers(users, searchTerm) {
    let results = [];

    for (let i = 0; i < users.length; i++) {
        for (let j = 0; j < users.length; j++) {
            if (users[i].name.toLowerCase().includes(searchTerm.toLowerCase())) {
                results.push(users[i]);
            }
        }
    }

    return results;
}

const users = [
    { name: "Alice" },
    { name: "Bob" },
    { name: "Charlie" }
];

console.log(findDuplicates([1, 2, 2, 3, 3, 4]));
console.log(searchUsers(users, "a"));
