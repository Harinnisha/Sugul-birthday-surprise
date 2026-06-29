from PIL import Image, ImageDraw

colors = [
    (255, 182, 193),  # Light pink
    (255, 240, 245),  # Lavender blush
    (200, 150, 220),  # Light purple
    (255, 215, 0),    # Gold
    (220, 180, 200),  # Mauve
    (240, 200, 220)   # Light rose
]

labels = ['photo1', 'photo2', 'photo3', 'photo4', 'photo5', 'photo6']

for i, label in enumerate(labels):
    img = Image.new('RGB', (400, 400), colors[i])
    draw = ImageDraw.Draw(img)
    
    # Add text
    text = f'Memory {i+1}\n❤️'
    bbox = draw.textbbox((0, 0), text)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    text_x = (400 - text_width) // 2
    text_y = (400 - text_height) // 2
    
    draw.text((text_x, text_y), text, fill=(255, 255, 255))
    
    # Save image
    path = f'images/{label}.jpg'
    img.save(path)
    print(f'Created {path}')

print("All images created successfully!")
