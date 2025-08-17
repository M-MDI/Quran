import os
import re

# Directory containing the surah files
sowar_dir = r"c:\Users\ASUS\Desktop\quran\quran-arabic-web\sowar"

def update_surah_format(file_path):
    """Update surah file to use single paragraph format"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if already updated (contains ﴿ symbols)
        if '﴿' in content:
            return False  # Already updated
            
        # Find all verse containers and replace with placeholder
        pattern = r'<div class="verse-container">.*?</div>'
        matches = re.findall(pattern, content, re.DOTALL)
        
        if matches:
            # Replace with single verse container
            new_verse_container = '''<div class="verse-container">
    <p class="verse-text">
        [الآيات ستضاف هنا بالتنسيق الصحيح]
    </p>
</div>'''
            
            # Remove all existing verse containers
            content = re.sub(pattern, '', content, flags=re.DOTALL)
            
            # Remove note containers
            note_pattern = r'<div class="note-container">.*?</div>'
            content = re.sub(note_pattern, '', content, flags=re.DOTALL)
            
            # Remove HTML comments
            comment_pattern = r'<!--.*?-->'
            content = re.sub(comment_pattern, '', content, flags=re.DOTALL)
            
            # Add the new verse container before the closing tags
            if '</div>' in content:
                # Find the last bismillah div and add after it
                bismillah_end = content.rfind('</div>')
                if bismillah_end != -1:
                    content = content[:bismillah_end + 6] + '\n\n' + new_verse_container + '\n'
                else:
                    content += '\n' + new_verse_container + '\n'
            
            # Clean up extra whitespace
            content = re.sub(r'\n\s*\n\s*\n', '\n\n', content)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return True
    except Exception as e:
        print(f"Error updating {file_path}: {e}")
        return False
    
    return False

def main():
    """Update all surah files"""
    updated_count = 0
    
    for filename in os.listdir(sowar_dir):
        if filename.endswith('.html') and filename.startswith(('0', '1')):
            file_path = os.path.join(sowar_dir, filename)
            
            # Skip files that already have complete content
            skip_files = [
                '001-al-fatiha.html',
                '103-al-asr.html', 
                '108-al-kawthar.html',
                '109-al-kafirun.html',
                '110-an-nasr.html',
                '112-al-ikhlas.html',
                '113-al-falaq.html',
                '114-an-nas.html',
                '097-al-qadr.html',
                '106-quraysh.html'
            ]
            
            if filename in skip_files:
                continue
                
            if update_surah_format(file_path):
                updated_count += 1
                print(f"Updated: {filename}")
    
    print(f"\nTotal files updated: {updated_count}")

if __name__ == "__main__":
    main()
