export default function isValidOpenRouterApiKey(key) {
	return typeof key === 'string' && key.startsWith('sk-or-') && key.length > 20;
}