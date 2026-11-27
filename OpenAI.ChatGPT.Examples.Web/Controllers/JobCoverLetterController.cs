using Microsoft.AspNetCore.Mvc;
using OpenAI.Chat;
using OpenAI.ChatGPT.Examples.Web.Helpers;
using OpenAI.ChatGPT.Examples.Web.Interfaces;

namespace OpenAI.ChatGPT.Examples.Web.Controllers
{
    public class JobCoverLetterController : Controller
    {
        private readonly IFileHelper _fileHelper;
        private readonly OpenAIHelper _openAIHelper;

        public JobCoverLetterController(IFileHelper fileHelper, OpenAIHelper openAIHelper)
        {
            _fileHelper = fileHelper;
            _openAIHelper = openAIHelper;
        }

        [Route("~/[controller]/")]
        public IActionResult Index()
        {
            var jobSpec = _fileHelper.GetJobSpec(Directory.GetCurrentDirectory());
            ViewBag.JobSpec = jobSpec;
            return View();
        }

        [HttpPost]
        [Route("[controller]/GetJobCoverLetter")]
        public IActionResult GetJobCoverLetter([FromBody] List<string> prompts)
        {
            var chatMessageList = new List<ChatMessage>();
            foreach (var prompt in prompts)
            {
                chatMessageList.Add(new UserChatMessage(prompt));
            }
            var textResponse = _openAIHelper.GetReponseFromPrompts(chatMessageList);

            return Json(textResponse);
        }
    }
}
