// entry/src/main/ets/pages/ProfilePage.ets

class Address {
  city: string = 'Shenzhen'
}

class Profile {
  name: string = 'Ada'
  visits: number = 0
  address: Address = new Address()
}

@Builder
function VisitLine(label: string, visits: number) {
  Row() {
    Text(`${label}: ${visits}`)
  }
}

@Entry
@Component
struct ProfilePage {
  @State profile: Profile = new Profile()

  build() {
    Column({ space: 12 }) {
      Text(this.profile.name)
      Text(this.profile.address.city)
      VisitLine('visits', this.profile.visits)

      Button('rename').onClick(() => {
        this.profile.name = 'Grace'
      })
      Button('move').onClick(() => {
        this.profile.address.city = 'Dongguan'
      })
      Button('visit').onClick(() => {
        this.profile.visits += 1
      })
    }
  }
}
