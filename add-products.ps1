# Add sample products to SuperPOS
$products = @(
    @{
        name = "Coca Cola 330ml"
        barcode = "5449000000996"
        price = 1.50
        cost = 0.80
        category_id = 1
        stock = 24
        min_stock = 5
        description = "Coca Cola Classic 330ml can"
    },
    @{
        name = "Pepsi 330ml"
        barcode = "5449000001009"
        price = 1.50
        cost = 0.80
        category_id = 1
        stock = 20
        min_stock = 5
        description = "Pepsi Cola 330ml can"
    },
    @{
        name = "KitKat 4 Finger"
        barcode = "7622210987654"
        price = 2.99
        cost = 1.50
        category_id = 1
        stock = 15
        min_stock = 3
        description = "KitKat 4 Finger chocolate bar"
    },
    @{
        name = "Snickers Bar"
        barcode = "7622210987655"
        price = 2.49
        cost = 1.25
        category_id = 1
        stock = 18
        min_stock = 3
        description = "Snickers chocolate bar"
    },
    @{
        name = "Lays Chips Original"
        barcode = "7622210987656"
        price = 3.99
        cost = 2.00
        category_id = 1
        stock = 12
        min_stock = 4
        description = "Lays Original potato chips"
    },
    @{
        name = "Red Bull 250ml"
        barcode = "9002490100070"
        price = 2.99
        cost = 1.50
        category_id = 1
        stock = 8
        min_stock = 2
        description = "Red Bull Energy Drink 250ml"
    }
)

foreach ($product in $products) {
    $body = $product | ConvertTo-Json
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000/api/products" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
        Write-Host "Added: $($product.name) - Status: $($response.StatusCode)"
    }
    catch {
        Write-Host "Error adding $($product.name): $($_.Exception.Message)"
    }
}

Write-Host "Product addition completed!"
