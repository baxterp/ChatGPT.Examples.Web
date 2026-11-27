using OpenAI.Chat;

namespace OpenAI.ChatGPT.Examples.Web.Helpers
{
    public class OpenAIHelper
    {
        private readonly IConfiguration _configuration;

        public OpenAIHelper(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private ChatClient CreateChatClient()
        {
            try
            {
                var openAiApiKey = _configuration["OpenAI:ApiKey"];

                if (string.IsNullOrWhiteSpace(openAiApiKey))
                    throw new InvalidOperationException("OpenAI:ApiKey is not configured.");

                ChatClient client = new(model: "gpt-5.2", apiKey: openAiApiKey);

                return client;
            }
            catch (Exception ex)
            {
                System.IO.File.WriteAllText("CreateChatClient.txt", ex.Message);
                throw;
            }
        }

        public string GetReponseFromPrompts(List<ChatMessage> userPrompts)
        {
            try
            {
                var client = CreateChatClient();

                var chatMessageList = new List<ChatMessage>();
                chatMessageList.AddRange(userPrompts);
                var chatMessage = chatMessageList.ToArray();

                var response = client.CompleteChat(chatMessage);

                var generatedText = response.Value.Content[0].Text;

                return generatedText;
            }
            catch (Exception ex)
            {
                System.IO.File.WriteAllText("GetReponse.txt", ex.Message);
                throw;
            }
        }
    }
}
