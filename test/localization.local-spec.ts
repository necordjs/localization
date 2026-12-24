import { Context, createCommandGroupDecorator, SlashCommandContext, Subcommand } from 'necord';
import { Injectable } from '@nestjs/common';

import { CurrentTranslate, localizationMapByKey, TranslationFn } from '../src/index.js';
import { createApplication } from './application.local-spec.js';

const PingCommands = createCommandGroupDecorator({
	name: 'ping',
	description: 'Ping commands'
});

@Injectable()
@PingCommands()
class Localization {
	@Subcommand({
		name: 'ping',
		description: 'Pong!',
		nameLocalizations: localizationMapByKey('commands.ping.name'),
		descriptionLocalizations: localizationMapByKey('commands.ping.description')
	})
	public ping(
		@Context() [interaction]: SlashCommandContext,
		@CurrentTranslate() t: TranslationFn
	) {
		const message = t('commands.ping.description');
		return interaction.reply(message);
	}
}

void createApplication(Localization);
