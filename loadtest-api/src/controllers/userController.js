
const users = require('../data/users');

exports.getAllUsers = (req, res) => {
    res.status(200).json(users);
};

exports.getUserById = (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({
            message: 'Usuário não encontrado'
        });
    }

    res.status(200).json(user);
};

exports.createUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Nome e email são obrigatórios'
        });
    }

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({
            message: 'Usuário não encontrado'
        });
    }

    const { name, email } = req.body;

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;

    res.status(200).json(user);
};

exports.deleteUser = (req, res) => {
    const index = users.findIndex(
        u => u.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Usuário não encontrado'
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        message: 'Usuário removido com sucesso'
    });
};
