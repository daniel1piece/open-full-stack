sequenceDiagram
	participant client
	participant server
	
	client->>server: Post a new note
	activate server
	server->>client: xhr doc cofirming a new note was added.
	deactivate server
	
	
