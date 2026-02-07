import { useState, KeyboardEvent, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap } from 'gsap';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

export default function TagInput({ tags, onChange, placeholder = "Escribe y presiona Enter para agregar tags" }: TagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const tagsContainerRef = useRef<HTMLDivElement>(null);
  const prevTagsLengthRef = useRef(tags.length);

  useEffect(() => {
    if (tags.length > prevTagsLengthRef.current && tagsContainerRef.current) {
      const newTag = tagsContainerRef.current.lastElementChild;
      if (newTag) {
        gsap.fromTo(
          newTag,
          {
            scale: 0,
            opacity: 0,
            rotation: -180,
          },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(1.7)',
          }
        );
      }
    }
    prevTagsLengthRef.current = tags.length;
  }, [tags]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        onChange([...tags, inputValue.trim()]);
      }
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string, index: number) => {
    const tagElement = tagsContainerRef.current?.children[index] as HTMLElement;
    if (tagElement) {
      gsap.to(tagElement, {
        scale: 0,
        opacity: 0,
        rotation: 180,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => {
          onChange(tags.filter(tag => tag !== tagToRemove));
        },
      });
    } else {
      onChange(tags.filter(tag => tag !== tagToRemove));
    }
  };

  return (
    <div className="w-full">
      <div ref={tagsContainerRef} className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent min-h-[50px]">
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag, index)}
              className="hover:text-primary-600 focus:outline-none transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[120px] outline-none bg-transparent"
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">Presiona Enter para agregar un tag</p>
    </div>
  );
}
