import { CommandsService } from 'necord';
import { Test } from '@nestjs/testing';

import {
	DefaultLocalizationAdapter,
	LOCALIZATION_ADAPTER,
	localizationMapByKey,
	NecordLocalizationModule,
	UserResolver
} from '../src/index.js';

describe('NecordLocalizationModule', () => {
	it.each(['forRoot', 'forRootAsync'])('localizes commands at startup with %s', async method => {
		const adapter = new DefaultLocalizationAdapter({
			locales: { 'en-US': { 'commands.sync.description': 'Sync' } }
		});
		const options = { adapter, resolvers: UserResolver };
		const localization =
			method === 'forRoot'
				? NecordLocalizationModule.forRoot(options)
				: NecordLocalizationModule.forRootAsync({ useFactory: async () => options });
		const command = {
			isContextMenu: () => false,
			isSlashCommand: () => true,
			getSubcommands: () => new Map(),
			getRawOptions: () => ({}),
			meta: {
				descriptionLocalizations: localizationMapByKey('commands.sync.description', [
					'en-US'
				])
			}
		};
		const module = await Test.createTestingModule({ imports: [localization] })
			.useMocker(token => {
				if (token === CommandsService) return { getCommands: () => [command] };
			})
			.compile();

		try {
			await module.init();
			expect(module.get(LOCALIZATION_ADAPTER)).toBe(adapter);
			expect(command.meta.descriptionLocalizations).toEqual({ 'en-US': 'Sync' });
		} finally {
			await module.close();
		}
	});
});
