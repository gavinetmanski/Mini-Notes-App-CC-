# Mini Notes App

A clean, simple, and functional note-taking application built with vanilla HTML, CSS, and JavaScript. Perfect for quick note-taking with local storage persistence.

## Features

- **Create Notes**: Add new notes with title and content
- **Edit Notes**: Update existing notes easily
- **Delete Notes**: Remove notes you no longer need
- **Search**: Quickly find notes by searching title or content
- **Local Storage**: All notes are automatically saved to your browser
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and intuitive user interface
- **Real-time Timestamps**: See when notes were created/updated with relative time display

## Getting Started

### Prerequisites

No installation or build process required! Just a modern web browser.

### Running the App

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd Mini-Notes-App-CC-
   ```

2. Open `index.html` in your web browser:
   - Double-click the `index.html` file, or
   - Right-click and select "Open with" your preferred browser, or
   - Use a local server (optional):
     ```bash
     python -m http.server 8000
     # Then navigate to http://localhost:8000
     ```

## Usage

### Adding a Note
1. Click the "Add New Note" button
2. Enter a title and content for your note
3. Click "Save Note"

### Editing a Note
1. Click the "Edit" button on any note card
2. Modify the title or content
3. Click "Save Note" to update

### Deleting a Note
1. Click the "Delete" button on any note card
2. Confirm the deletion in the popup

### Searching Notes
- Type in the search box at the top
- Notes will filter in real-time based on title or content matches

## File Structure

```
Mini-Notes-App-CC-/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── app.js          # Application logic and functionality
└── README.md       # This file
```

## Technical Details

### Technologies Used
- HTML5
- CSS3 (with CSS Variables for theming)
- Vanilla JavaScript (ES6+)
- LocalStorage API

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Data Persistence
Notes are stored in the browser's LocalStorage, which means:
- Notes persist across browser sessions
- Each browser/device maintains its own notes
- Clearing browser data will delete all notes
- Maximum storage is typically 5-10MB (plenty for thousands of notes)

## Features in Detail

### Note Object Structure
```javascript
{
  id: "unique-timestamp-id",
  title: "Note Title",
  content: "Note content...",
  createdAt: "ISO-timestamp",
  updatedAt: "ISO-timestamp"
}
```

### Keyboard Shortcuts
- `ESC`: Close the note modal

## Future Enhancements

Potential features for future versions:
- Color coding/categories for notes
- Export notes to JSON/text file
- Import notes functionality
- Rich text editing
- Cloud sync capability
- Note sharing
- Dark mode toggle
- Pin important notes

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## Author

Built with Claude Code
