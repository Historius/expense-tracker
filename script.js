console.log("Трекер расходов запущен");

const expenses = [
    {
        name: "Кофе",
        amount: 4.5,
        category: "Еда"
    },
    {
        name: "Обед",
        amount: 12,
        category: "Еда"
    },
    {
        name: "Билет на автобус",
        amount: 3.5,
        category: "Транспорт"
    },
    {
        name: "Фильм",
        amount: 10,
        category: "Развлечения"
    },
    {
        name: "Молоко",
        amount: 2.5,
        category: "Еда"
    }
];

function printExpenses(expenses) {
    if (expenses.length === 0) {
        console.log("Расходов пока нет.");
        return;
    }

    for (const expense of expenses) {
        console.log(`${expense.name} — ${expense.amount} (${expense.category})`);
    }
}

function getTotalAmount(expenses) {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
}

function getAverageAmount(expenses) {
    if (expenses.length === 0) {
        return 0;
    }

    const totalAmount = getTotalAmount(expenses);

    return totalAmount / expenses.length;
}

function filterByCategory(expenses, category) {
    return expenses.filter(expense => expense.category === category);
}

function getMostExpensiveExpense(expenses) {
    if (expenses.length === 0) {
        return null;
    }

    return expenses.reduce((mostExpensive, expense) => {
        if (expense.amount > mostExpensive.amount) {
            return expense;
        }

        return mostExpensive;
    });
}

function getTotalsByCategory(expenses) {
    return expenses.reduce((totals, expense) => {
        const category = expense.category;

        if (totals[category] === undefined) {
            totals[category] = 0;
        }

        totals[category] += expense.amount;

        return totals;
    }, {});
}

function addExpense(name, amount, category = "Прочее") {
    if (!name) {
        console.log("Ошибка: название расхода не может быть пустым.");
        return;
    }

    if (amount <= 0) {
        console.log("Ошибка: сумма расхода должна быть больше нуля.");
        return;
    }

    const newExpense = {
        name,
        amount,
        category
    };

    expenses.push(newExpense);
}

function printReport(expenses) {
    console.log("=== ОТЧЁТ ПО РАСХОДАМ ===");

    console.log("Список расходов:");
    printExpenses(expenses);

    console.log("Общая сумма:", getTotalAmount(expenses));

    console.log("Средний чек:", getAverageAmount(expenses));

    const mostExpensiveExpense = getMostExpensiveExpense(expenses);

    if (mostExpensiveExpense === null) {
        console.log("Самую дорогую трату найти нельзя: расходов пока нет.");
    } else {
        console.log(
            "Самая дорогая трата:",
            `${mostExpensiveExpense.name} — ${mostExpensiveExpense.amount}`
        );
    }

    console.log("По категориям:");

    const totalsByCategory = getTotalsByCategory(expenses);

    for (const category in totalsByCategory) {
        console.log(`${category}: ${totalsByCategory[category]}`);
    }
}

printReport(expenses);
