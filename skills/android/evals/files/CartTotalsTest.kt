// shared/src/commonTest/kotlin/com/example/shop/CartTotalsTest.kt
package com.example.shop

import kotlin.test.Test
import kotlin.test.assertEquals

class CartTotalsTest {
    @Test
    fun `given an empty cart, when an item is added, then the total updates`() {
        val cart = Cart().add(Item(id = "a", cents = 250))
        assertEquals(250, cart.totalCents)
    }

    @Test
    fun `discount is applied once`() {
        val cart = Cart(discountPercent = 10).add(Item(id = "a", cents = 1000))
        assertEquals(900, cart.totalCents)
    }
}
