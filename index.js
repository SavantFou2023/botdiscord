require("dotenv").config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.TOKEN;
const CHANNEL_ID = "1479963337717715105";

let messageId = null;

/* liste avec 5 places fixes */
let list = ["Libre ","Libre","Libre","Libre","Libre"];

/* construit le message */
function buildMessage(){

  let description = "Ici tu trouvera la liste d'attente des joueur attendant leurs builds. Elle sera mis a jour automatiquement.\n";
  description += "Chaque pseudo est acompagné d'une pastille sois 🚫 : Libre, 🔴 : non commencé, 🔵 : commencé, 🟢 : fini\n\n";

  for(let i = 0; i < list.length; i++){
    description += `**${i+1}.** ${list[i]}\n`;
  }

  const embed = new EmbedBuilder()
    .setTitle("📢 **Liste d'attente build IS**")
    .setDescription(description)
    .setColor(0x5865F2);

  return { embeds: [embed] };
}

client.once("ready", async () => {

  console.log("Bot connecté");

  const channel = await client.channels.fetch(CHANNEL_ID);

  const msg = await channel.send(buildMessage());

  messageId = msg.id;

});

client.on("interactionCreate", async interaction => {

  if(!interaction.isChatInputCommand()) return;

  if(interaction.commandName === "set"){

    let place = interaction.options.getInteger("place") - 1;
    let name = interaction.options.getString("nom");

    if(name === "end"){

      list.splice(place,1);
      list.push("Libre");

    } else {

      list[place] = name;

    }

    const channel = await client.channels.fetch(CHANNEL_ID);
    const msg = await channel.messages.fetch(messageId);

    await msg.edit(buildMessage());

    await interaction.reply({
      content: "Liste mise à jour ✅",
      ephemeral: true
    });

  }

});

client.login(TOKEN);