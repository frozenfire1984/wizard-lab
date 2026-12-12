<script setup lang="ts">
import { useArchiveStore } from '@/stores/archive.store.ts'

const archive = useArchiveStore()

</script>

<template>
  <section>
    <article>
      <h1>Archive</h1>
      <div>
        <ul class="archive-list">
          <li class="archive-item" v-for="item in archive.items" :key="item.orderId">

            <dl class="archive-item__dl">
              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">ID:</dt>
                <dd>{{ item.orderId }}</dd>
              </div>

              <div class="archive-item__dl-el" v-if="item.date">
                <dt class="archive-item__dt">Date: </dt>
                <dd>{{ new Date(item.date).toDateString() }}</dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Size: </dt>
                <dd>{{ item.size.title }}</dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Toppings: </dt>
                <dd>
                  <ul class="archive-item__inner-list">
                    <li v-for="(topping, index) in item.topping" :key="topping.id">
                      {{ topping.title }}{{ index < item.topping.length - 1 ? ', ' : '' }}
                    </li>
                  </ul>
                </dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Name: </dt>
                <dd>{{ item.firstName }} {{ item.lastName }}</dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Phone: </dt>
                <dd>{{ item.phone }}</dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Delivery method: </dt>
                <dd>{{ item.deliveryMethod }}</dd>
              </div>

              <template v-if="item.deliveryMethod === 'courier'">
                <div class="archive-item__dl-el">
                  <dt class="archive-item__dt">City: </dt>
                  <dd>{{ item.city }}</dd>
                </div>

                <div class="archive-item__dl-el">
                  <dt class="archive-item__dt">Address: </dt>
                  <dd>{{ item.address }}</dd>
                </div>
              </template>

              <div v-if="item.discount" class="archive-item__dl-el">
                <dt class="archive-item__dt">Discount: </dt>
                <dd>{{ item.discount }}$</dd>
              </div>

              <div v-if="item.gift" class="archive-item__dl-el">
                <dt class="archive-item__dt">Gift: </dt>
                <dd>{{ item.gift.title }}</dd>
              </div>

              <div class="archive-item__dl-el">
                <dt class="archive-item__dt">Price: </dt>
                <dd>{{ item.priceFromServer }}$</dd>
              </div>
            </dl>
          </li>
        </ul>
      </div>
    </article>
  </section>
</template>

<style scoped lang="scss">
.archive-list {
  display: grid;
  gap: 12px;
  margin-top: 24px;
  padding: 0;
}

.archive-item {
  list-style: none;
  padding-block: 16px;
  border-top: 1px #ccc solid;

  &__dl {
    padding: 0;
  }

  &__dl-el {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__dt {
    font-weight: bold;
  }

  &__inner-list {
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
  }
}
</style>