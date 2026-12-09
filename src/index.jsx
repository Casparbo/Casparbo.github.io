class ChatMessage {
	constructor(text, isPrompt=false) {
		this.text = text;
		this.isPrompt = isPrompt;
	}
}

function Main() {
	const [messages, setMessages] = React.useState([]);
	return (
		<>
		<div id="chat-history">
			<ChatHistory messages={messages}/>
		</div>
		<PromptInput addPrompt={(msg) => setMessages([...messages, new ChatMessage(msg, true)])}/>
		</>
	);
}

function ChatHistory({messages}) {
	return messages.map((msg, id) => {
		c = msg.isPrompt ? "prompt" : "";
		return <p className={c} key={id}>
				{msg.text.split("\n").map((par, jd) => {
					return <React.Fragment key={jd}>{par}<br /></React.Fragment>;
				})}
			</p>
	});
}

function PromptInput({addPrompt}) {
	const [prompt, setPrompt] = React.useState("");
	const submit = () => {
			if (prompt.length > 0) {
				addPrompt(prompt);
				setPrompt("");
			}
		}; 

	return (
		<form onSubmit={(event) => {
			event.preventDefault();
			submit();
		}}>
			<textarea id="chatinput" placeholder="Chat with me..." onChange={(event) => setPrompt(event.target.value)}
				onKeyPress={(event) => {
				if (event.key === "Enter" && !event.shiftKey) {
					event.preventDefault();
					submit();
				}
			}} value={prompt}></textarea>
			<input type="submit" value="Submit"/>
		</form>
	);
}

const chats = ReactDOM.createRoot(document.getElementsByTagName('main')[0]);
chats.render(<Main/>);