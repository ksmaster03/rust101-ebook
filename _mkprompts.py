# สร้าง prompts.json สำหรับ chatgpt-bridge (ปก + ภาพเปิดบท chNN + ภาพกลางบท chNN-b)
import io, json

STYLE = ("Warm hand-drawn editorial cartoon illustration, doodle sketchbook style with confident black ink lines "
         "and flat colors (rust orange, teal, soft yellow, cream) on a cream paper background, "
         "a small cute round orange crab mascot with big friendly eyes appears as a helpful sidekick, "
         "friendly Thai people with simple expressive faces, playful and slightly funny mood, "
         "clean composition with generous empty space, ")
TAIL = (" NO text, no words, no letters, no numbers, no code, no logos, no brand marks. "
        "No writing on any screen, board or paper: all screens, boards and papers show only simple shapes, "
        "colored blocks, arrows and circles.")

WIDE = "wide landscape 3:2. "
TALL = "tall portrait 2:3. "

scenes = {
 "cover": (TALL, "Book cover art: a confident young Thai learner sitting cross-legged with a laptop, "
           "the orange crab mascot standing proudly on top of the laptop holding a tiny wrench, "
           "a friendly glowing chat bubble shape floating beside them as an AI helper, "
           "a few simple gears and puzzle pieces around them. Keep the top 35% and bottom 15% as calm empty cream space for a title."),
 "ch01": (WIDE, "A curious Thai office accountant reading news on a tablet, big question marks floating, "
          "the orange crab mascot peeking from behind the tablet waving hello, a city skyline of tall server towers in the background."),
 "ch01-b": (WIDE, "A row of storage lockers, one locker door open with a key, a sneaky second shadowy key floating nearby crossed out, "
            "the orange crab mascot guarding the locker with a shield, metaphor for memory safety."),
 "ch02": (WIDE, "A Thai high school student confused in front of a computer, a cutaway view of the computer as a tiny restaurant kitchen "
          "with a chef (CPU), a prep table (memory) and a pantry shelf (files), the crab mascot acting as a waiter."),
 "ch02-b": (WIDE, "A translator character turning a thick stack of handwritten recipe pages into a neat machine of gears, "
            "the crab mascot carrying pages, metaphor for a compiler."),
 "ch03": (WIDE, "A Thai school computer teacher setting up rows of computers in a classroom, plugging cables, "
          "the crab mascot unpacking a toolbox full of tools onto a desk."),
 "ch03-b": (WIDE, "A laptop showing a simple window with one big happy speech bubble shape, a student cheering with arms up, "
            "the crab mascot throwing confetti, first program celebration."),
 "ch04": (WIDE, "A tired Thai university student at a desk late at night with a desk lamp, a friendly glowing AI helper shaped like a soft cloud "
          "explaining with simple diagrams on a floating chalkboard of shapes, the crab mascot taking notes."),
 "ch04-b": (WIDE, "The student and the AI cloud helper at a whiteboard; the AI points to a hint lightbulb while hiding an answer card behind its back, "
            "the crab mascot giving thumbs up, metaphor for asking for hints not answers."),
 "ch05": (WIDE, "A Thai computer repair technician at a workbench with labeled boxes of different shapes and sizes (no writing), "
          "putting parts into the right boxes, the crab mascot sorting screws, metaphor for variables and types."),
 "ch05-b": (WIDE, "A simple machine with an input funnel on the left and an output chute on the right, items go in and a finished item comes out, "
            "the crab mascot turning the crank, metaphor for a function."),
 "ch06": (WIDE, "A young Thai woman and her little nephew playing a number guessing game with cards face down on a table, "
          "the nephew pointing up and down arrows, the crab mascot holding a hidden card."),
 "ch06-b": (WIDE, "A cute vending machine with several big round buttons, each button leads to a different snack chute, "
            "the crab mascot pressing a button, metaphor for match branching."),
 "ch07": (WIDE, "A Thai programmer handing a single big car key to a friend while the crab mascot points out that the original hand is now empty, "
          "metaphor for ownership move, clean and funny."),
 "ch07-b": (WIDE, "A split scene: on the left a neat stack of plates (stack), on the right a big warehouse with numbered shelves (heap), "
            "the crab mascot carrying a box between them."),
 "ch08": (WIDE, "A Thai programmer lending a book to several friends who read it together on a bench, while one friend with a pencil waits politely in line, "
            "the crab mascot acting as a librarian, metaphor for shared and mutable borrowing."),
 "ch08-b": (WIDE, "A friendly but strict checkpoint officer at a gate checking library cards of people borrowing books, "
            "the crab mascot wearing a small officer hat, metaphor for the borrow checker."),
 "ch09": (WIDE, "A Thai coffee shop owner at the counter organizing receipts into neat cards and colored category trays, "
          "the crab mascot stacking the cards, cozy cafe background."),
 "ch09-b": (WIDE, "A traffic light with three lights and a gift parcel box that might be empty or contain a present, "
            "the crab mascot peeking into the box, metaphor for enum and Option."),
 "ch10": (WIDE, "A sleepy Thai developer woken at 3 am by a phone ringing, a server rack with one blinking red light, "
             "the crab mascot holding a safety net under a falling box, metaphor for error handling."),
 "ch10-b": (WIDE, "Two paths at a fork in the road: one path leads to a green checkpoint, the other to an orange detour sign shape, "
             "a traveler choosing calmly with a map, the crab mascot as a guide."),
 "ch11": (WIDE, "A Thai data analyst surrounded by many small receipt cards flowing on a conveyor belt into category bins, "
             "the crab mascot pulling a lever, metaphor for iterators and collections."),
 "ch11-b": (WIDE, "A long conveyor belt where items pass through a filter gate, then a painting station, then pile into a basket, "
             "the crab mascot watching with a clipboard of shapes, metaphor for map filter collect."),
 "ch12": (WIDE, "A Thai developer holding a driving license card shape, several different vehicles (car, scooter, tuk tuk) lined up "
             "each with the same badge shape, the crab mascot handing out badges, metaphor for traits."),
 "ch12-b": (WIDE, "A universal box with adjustable compartments that can hold fruit, books or toys, "
             "the crab mascot labeling it with shapes, metaphor for generics."),
 "ch13": (WIDE, "A Thai team lead untangling a giant messy ball of yarn into neatly labeled drawers of a cabinet, "
             "the crab mascot placing items into drawers, metaphor for modules and project structure."),
 "ch13-b": (WIDE, "A small quality inspection station where each finished toy passes under a magnifying glass and gets a green dot sticker, "
             "the crab mascot as inspector, metaphor for unit tests."),
 "ch14": (WIDE, "A Thai freelancer typing in a dark terminal window on a laptop (window shows only simple bars and blocks), "
             "a tiny notebook and coins on the desk, the crab mascot sitting on the notebook."),
 "ch14-b": (WIDE, "A single small sturdy toolbox being handed from one computer to another computer, "
             "the crab mascot carrying it like a backpack, metaphor for a single portable program file."),
 "ch15": (WIDE, "A Thai developer at a busy noodle shop counter taking orders from many tables at once while pots cook, "
             "the crab mascot running between tables, metaphor for async work."),
 "ch15-b": (WIDE, "Several workers each carrying boxes on separate parallel lanes without bumping into each other, "
             "the crab mascot directing traffic with flags, metaphor for threads."),
 "ch16": (WIDE, "A drive-through window of a small restaurant where cars order and receive neat packages, "
             "a Thai backend developer working behind the window, the crab mascot handing out packages, metaphor for a web API."),
 "ch16-b": (WIDE, "A mobile phone and a server building connected by a friendly bridge with small envelopes walking across, "
             "the crab mascot carrying an envelope."),
 "ch17": (WIDE, "A Thai engineering team lead and a friendly AI cloud helper working side by side at a long desk, "
             "a strict but kind inspector robot checking their work with a magnifying glass, the crab mascot holding a checklist of shapes."),
 "ch17-b": (WIDE, "A circular workflow of four stations: a planning table, a test station, a building station, a review station, "
             "connected by arrows in a loop, the crab mascot riding along the loop on a small cart."),
 "ch18": (WIDE, "A Thai developer sending a paper airplane from a laptop to a friendly glowing AI cloud which sends back a neat summary card shape, "
             "a small safe with a key on the desk, the crab mascot guarding the safe."),
 "ch18-b": (WIDE, "A friendly AI cloud reaching out with a tool hand to press a calculator shaped button on a small machine owned by the developer, "
             "the crab mascot operating the machine, metaphor for tool use."),
 "ch19": (WIDE, "A friendly AI cloud plugging a big universal plug into a wall socket strip where several small tool devices are connected, "
             "a Thai developer watching proudly, the crab mascot holding the cable."),
 "ch19-b": (WIDE, "A small locked toolbox with only two tools visible and the rest locked away, a fence around a garden plot, "
             "the crab mascot as a gatekeeper, metaphor for limiting what an AI tool can do."),
 "ch20": (WIDE, "Two Thai people, a beginner and an experienced developer, standing at the start of a winding road that leads to many destinations "
             "(a tiny chip, a browser window shape, a game controller, a rocket), the crab mascot holding a map."),
 "ch20-b": (WIDE, "A cheerful graduation scene with the crab mascot wearing a tiny graduation cap on top of a stack of books, "
             "sunrise in the background, confetti shapes."),
}

out = [{"id": k, "prompt": STYLE + v[0] + v[1] + TAIL} for k, v in scenes.items()]
io.open("prompts.json", "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1))
print(len(out), "prompts")
