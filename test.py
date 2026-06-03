import pyautogui as pg
import time

# Start hone se pehle 8 seconds ka time milega
time.sleep(2)

for i in range(50):
    if i%2==0:
        pg.write("party")
        pg.press("enter")
    else:
        pg.write("happy birthday")
        pg.press("enter")
