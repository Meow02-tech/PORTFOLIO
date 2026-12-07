def display_banner():
    print()
    print("=======================================================================")
    print(" CCC    OOO   FFFFF FFFFF EEEEE EEEEE     BBB   RRR   EEEEE W   W")
    print("C   C  O   O  F     F     E     E         B  B  R  R  E     W   W")
    print("C      O   O  FFFFF FFFFF EEEEE EEEEE     BBB   RRR   EEEEE W W W")
    print("C      O   O  F     F     E     E         B  B  R R   E     W W W")
    print("C   C  O   O  F     F     E     E         B  B  R  R  E     W W W")
    print(" CCC    OOO   F     F     EEEEE EEEEE     BBB   R   R EEEEE W W W")
    print("=======================================================================")
    print()


def display_menu():
    print("================================ MENU ==================================")
    print()
    print("ICED COFFEE                                         PRICE")
    print()
    print("                                                Small  Medium  Large")
    print("1. Iced Latte ------------------------------- 150    170    180")
    print("2. Iced Cappuccino -------------------------- 150    170    180")
    print("3. Iced Americano --------------------------- 150    170    180")
    print("4. Iced Mocha ------------------------------- 150    170    180")
    print("5. Iced Caramel Macchiato ------------------- 150    170    180")
    print()
    print("HOT COFFEE:")
    print()
    print("                                                      Medium  Large")
    print("1. Espresso ----------------------------------------- 170     180")
    print("2. Americano ---------------------------------------- 170     180")
    print("3. Cappuccino --------------------------------------- 170     180")
    print("4. Latte -------------------------------------------- 170     180")
    print("5. Macchiato ---------------------------------------- 170     180")
    print()
    print("=======================================================================")
    print()


def main():
    orders = []
    total_price = 0.0
    display_banner()
    display_menu()

    while True:
        print("Good day! What coffee would you like: [A] Iced Coffee or [B] Hot Coffee")
        coffee_choice = input("Enter the letter of your choice: ").strip().upper()
        print()

        coffee_name = ""
        size_choice = ""
        price = 0.0

        if coffee_choice == 'A':
            print("[A] Iced Latte  [B] Iced Cappuccino  [C] Iced Americano  [D] Iced Mocha  [E] Iced Caramel Macchiato")
            iced_choice = input("Pick your order: ").strip().upper()
            iced_map = {
                'A': "Iced Latte",
                'B': "Iced Cappuccino",
                'C': "Iced Americano",
                'D': "Iced Mocha",
                'E': "Iced Caramel Macchiato"
            }
            coffee_name = iced_map.get(iced_choice)
            if not coffee_name:
                print("Invalid choice.")
                continue

            print("Choose size: [S] Small  [M] Medium  [L] Large")
            size_input = input("Enter size: ").strip().upper()
            if size_input == 'S':
                size_choice = "Small"
                price = 150
            elif size_input == 'M':
                size_choice = "Medium"
                price = 170
            elif size_input == 'L':
                size_choice = "Large"
                price = 180
            else:
                print("Invalid size. Defaulting to Medium.")
                size_choice = "Medium"
                price = 170

        elif coffee_choice == 'B':
            print("[A] Espresso  [B] Americano  [C] Cappuccino  [D] Latte  [E] Macchiato")
            hot_choice = input("Pick your order: ").strip().upper()
            hot_map = {
                'A': "Espresso",
                'B': "Americano",
                'C': "Cappuccino",
                'D': "Latte",
                'E': "Macchiato"
            }
            coffee_name = hot_map.get(hot_choice)
            if not coffee_name:
                print("Invalid choice.")
                continue

            print("Choose size: [M] Medium  [L] Large")
            size_input = input("Enter size: ").strip().upper()
            if size_input == 'M':
                size_choice = "Medium"
                price = 170
            elif size_input == 'L':
                size_choice = "Large"
                price = 180
            else:
                print("Invalid size. Defaulting to Medium.")
                size_choice = "Medium"
                price = 170

        else:
            print("Invalid choice. Please select A or B.")
            continue

        orders.append(f"{coffee_name} ({size_choice}) - PHP {price}")
        total_price += price

        cont = input("Would you like to add another order? (yes/no): ").strip().lower()
        if cont == "no":
            break

    print("\n=======================================================================")
    print("Your Orders:")
    for order in orders:
        print(order)
    print(f"Total Price: PHP {total_price}")
    print("Thank you for your order! Have a great day!")


if __name__ == "__main__":
    main()
