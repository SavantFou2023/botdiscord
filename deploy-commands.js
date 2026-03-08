const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = "1480119537004314714";
const GUILD_ID = "1407676512018104402";

const commands = [
    new SlashCommandBuilder()
        .setName("set")
        .setDescription("Modifier une place")
        .addIntegerOption(option =>
            option.setName("place")
            .setDescription("Numéro de la place")
            .setRequired(true))
        .addStringOption(option =>
            option.setName("nom")
            .setDescription("Nom ou end pour supprimer")
            .setRequired(true))
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log("Enregistrement de la commande...");

        await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            { body: commands }
        );

        console.log("Commande enregistrée !");
    } catch (error) {
        console.error(error);
    }
})();