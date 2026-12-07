import java.util.Scanner;

public class PotatoFriesMenu {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        boolean repeat = true;

        while (repeat) {
            System.out.println("############################################");
            System.out.println("###     WELCOME TO POTATO FRIES MENU!    ###");
            System.out.println("############################################");
            System.out.println();
            System.out.println("1. Potato Fries - Regular PHP 35");
            System.out.println("2. Potato Fries - Large PHP 60");
            System.out.println("3. Potato Fries - Jumbo PHP 90");
            System.out.println("4. Potato Fries - Mega PHP 119");
            System.out.println("5. Potato Fries - Giga PHP 189");

            int friesChoice = 0;
            while (friesChoice < 1 || friesChoice > 5) {
                System.out.print("Please select the size of Potato Fries (1-5): ");
                friesChoice = scanner.nextInt();
                if (friesChoice < 1 || friesChoice > 5) {
                    System.out.println("Invalid choice. Please try again.");
                }
            }

            String[] friesSizes = {"Regular", "Large", "Jumbo", "Mega", "Giga"};
            int[] friesPrices = {35, 60, 90, 119, 189};
            String selectedFries = friesSizes[friesChoice - 1];
            int friesPrice = friesPrices[friesChoice - 1];
            System.out.println("You selected: " + selectedFries + " - PHP " + friesPrice);

            System.out.println("\n############################################");
            System.out.println("###        SELECT YOUR FLAVOR OPTION     ###");
            System.out.println("############################################");

            System.out.println("\nWhat flavor would you like to choose?");
            System.out.println("1. Cheese");
            System.out.println("2. BBQ");
            System.out.println("3. Sour Cream");
            System.out.println("4. Chili BBQ");
            System.out.println("5. Sour Cheese");
            System.out.println("6. Chili Cheese");

            int flavorChoice = 0;
            while (flavorChoice < 1 || flavorChoice > 6) {
                System.out.print("Please select a flavor (1-6): ");
                flavorChoice = scanner.nextInt();
                if (flavorChoice < 1 || flavorChoice > 6) {
                    System.out.println("Invalid choice. Please try again.");
                }
            }

            String[] flavors = {"Cheese", "BBQ", "Sour Cream", "Chili BBQ", "Sour Cheese", "Chili Cheese"};
            String selectedFlavor = flavors[flavorChoice - 1];
            System.out.println("You selected flavor: " + selectedFlavor);

            System.out.println("\n############################################");
            System.out.println("###        CHOOSE YOUR DRINK OPTION      ###");
            System.out.println("############################################");

            System.out.println("\nDo you want to buy a drink?");
            System.out.println("1. Yes");
            System.out.println("2. No, thanks!");

            int drinkChoice = 0;
            while (drinkChoice < 1 || drinkChoice > 2) {
                System.out.print("Please enter your choice (1-2): ");
                drinkChoice = scanner.nextInt();
                if (drinkChoice < 1 || drinkChoice > 2) {
                    System.out.println("Invalid choice. Please try again.");
                }
            }

            String selectedDrink = "None";
            int drinkPrice = 0;

            if (drinkChoice == 1) {
                System.out.println("\nAvailable drinks:");
                System.out.println("1. Coke - PHP 25");
                System.out.println("2. Pineapple 16 oz - PHP 25");
                System.out.println("3. Bottled water - PHP 15");

                int drinkTypeChoice = 0;
                while (drinkTypeChoice < 1 || drinkTypeChoice > 3) {
                    System.out.print("Please select a drink (1-3): ");
                    drinkTypeChoice = scanner.nextInt();
                    if (drinkTypeChoice < 1 || drinkTypeChoice > 3) {
                        System.out.println("Invalid choice. Please try again.");
                    }
                }

                String[] drinks = {"Coke", "Pineapple 16 oz", "Bottled water"};
                int[] drinkPrices = {25, 25, 15};
                selectedDrink = drinks[drinkTypeChoice - 1];
                drinkPrice = drinkPrices[drinkTypeChoice - 1];
                System.out.println("You selected drink: " + selectedDrink + " - PHP " + drinkPrice);
            }

            int totalPrice = friesPrice + drinkPrice;
            System.out.println("\n############################################");
            System.out.println("###              ORDER SUMMARY           ###");
            System.out.println("############################################");
            System.out.println("Fries: " + selectedFries + " (" + selectedFlavor + ") - PHP " + friesPrice);
            System.out.println("Drink: " + selectedDrink + " - PHP " + drinkPrice);
            System.out.println("Total Price: PHP " + totalPrice);

            System.out.println("\nDo you want to confirm your order?");
            System.out.println("1. Yes");
            System.out.println("2. No");

            int confirmChoice = 0;
            while (confirmChoice < 1 || confirmChoice > 2) {
                System.out.print("Please enter your choice (1-2): ");
                confirmChoice = scanner.nextInt();
                if (confirmChoice < 1 || confirmChoice > 2) {
                    System.out.println("Invalid choice. Please try again.");
                }
            }

            if (confirmChoice == 1) {
                System.out.println("\n********************************************");
                System.out.println("***       THANK YOU FOR YOUR ORDER!      ***");
                System.out.println("***              ENJOY!                  ***");
                System.out.println("********************************************\n");
                repeat = false;
            } else {
                System.out.println("\n############################################");
                System.out.println("###         STARTING A NEW ORDER         ###");
                System.out.println("############################################");
                System.out.println("\nWould you like to order again?");
                System.out.println("1. Yes");
                System.out.println("2. No");

                int repeatChoice = 0;
                while (repeatChoice < 1 || repeatChoice > 2) {
                    System.out.print("Please enter your choice (1-2): ");
                    repeatChoice = scanner.nextInt();
                    if (repeatChoice < 1 || repeatChoice > 2) {
                        System.out.println("Invalid choice. Please try again.");
                    }
                }

                repeat = (repeatChoice == 1);
            }
        }

        System.out.println("\n********************************************");
        System.out.println("***       THANK YOU FOR VISITING!        ***");
        System.out.println("***           HAVE A GREAT DAY!          ***");
        System.out.println("********************************************\n");
        scanner.close();
    }
}
