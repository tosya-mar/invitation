<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { wedding } from '../../data/wedding'
import SectionTitle from '../SectionTitle.vue'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Attending = '' | 'yes' | 'no' | 'maybe'

const STORAGE_KEY = 'wedding:rsvp-sent'
const ENDPOINT = 'https://api.web3forms.com/submit'
const SUBMIT_TIMEOUT_MS = 15000

const attendLabels: Record<Exclude<Attending, ''>, string> = {
  yes: 'Да, с радостью приду',
  no: 'Нет, к сожалению, не получится',
  maybe: 'Пока не уверен(а), сообщу',
}

const form = reactive({
  name: '',
  attending: '' as Attending,
  composition: '',
  alcohol: [] as string[],
  comment: '',
  honey: '',
})

const status = ref<Status>(localStorage.getItem(STORAGE_KEY) ? 'sent' : 'idle')
const errorText = ref('')
const touched = ref(false)

const showsDetails = computed(() => form.attending === 'yes' || form.attending === 'maybe')
const nameError = computed(() => touched.value && !form.name.trim())
const attendError = computed(() => touched.value && !form.attending)

function toggleNoAlcohol(option: string) {
  const none = wedding.alcoholOptions[wedding.alcoholOptions.length - 1]
  if (option === none && form.alcohol.includes(none)) form.alcohol = [none]
  else if (option !== none) form.alcohol = form.alcohol.filter((a) => a !== none)
}

const payload = computed(() => {
  const data: Record<string, string | boolean> = {
    access_key: wedding.rsvpAccessKey,
    subject: `Анкета гостя: ${form.name.trim()}`,
    from_name: 'Свадебная анкета',
    botcheck: false,
    name: form.name.trim(),
    'Имя и фамилия': form.name.trim(),
    'Присутствие': form.attending ? attendLabels[form.attending] : '',
  }
  if (showsDetails.value) {
    data['В каком составе'] = form.composition.trim() || '—'
    data['Предпочтения по алкоголю'] = form.alcohol.join(', ') || '—'
  }
  if (form.comment.trim()) data['Комментарий'] = form.comment.trim()
  return data
})

const mailtoHref = computed(() => {
  const lines = Object.entries(payload.value)
    .filter(([k]) => !['access_key', 'botcheck', 'from_name', 'subject'].includes(k))
    .map(([k, v]) => `${k}: ${v}`)
  return `mailto:${wedding.rsvpEmail}?subject=${encodeURIComponent(String(payload.value.subject))}&body=${encodeURIComponent(lines.join('\n'))}`
})

async function submitAjax(): Promise<{ ok: boolean; message: string }> {
  if (!wedding.rsvpAccessKey.trim()) {
    return { ok: false, message: 'отправка пока не настроена' }
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload.value),
      signal: controller.signal,
    })
    const json = (await res.json().catch(() => ({}))) as {
      success?: boolean
      message?: string
      body?: { message?: string }
    }
    const message = json.body?.message || json.message || `HTTP ${res.status}`
    return { ok: res.ok && json.success === true, message }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      return { ok: false, message: 'Сервер не ответил вовремя' }
    }
    throw e
  } finally {
    window.clearTimeout(timer)
  }
}

async function submit() {
  touched.value = true
  if (!form.name.trim() || !form.attending) return
  if (form.honey) return

  status.value = 'sending'
  errorText.value = ''
  try {
    const result = await submitAjax()
    if (!result.ok) throw new Error(result.message)
    status.value = 'sent'
    localStorage.setItem(STORAGE_KEY, new Date().toISOString())
  } catch (e) {
    status.value = 'error'
    errorText.value = e instanceof Error ? e.message : String(e)
  }
}

function again() {
  localStorage.removeItem(STORAGE_KEY)
  status.value = 'idle'
  touched.value = false
}
</script>

<template>
  <div id="rsvp" class="rsvp">
    <svg class="rsvp__defs" aria-hidden="true">
      <filter id="wc-rsvp" x="-25%" y="-25%" width="150%" height="150%">
        <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="3" seed="5" />
        <feDisplacementMap in="SourceGraphic" scale="16" />
        <feGaussianBlur stdDeviation="1" />
      </filter>
    </svg>
    <!-- <svg class="rsvp__wash rsvp__wash--tl" viewBox="0 0 120 100" aria-hidden="true">
      <g filter="url(#wc-rsvp)" fill="#aec0d8">
        <ellipse cx="28" cy="32" rx="58" ry="42" opacity="0.32" />
        <ellipse cx="42" cy="40" rx="36" ry="26" opacity="0.22" />
      </g>
    </svg> -->
    <!-- <svg class="rsvp__wash rsvp__wash--br" viewBox="0 0 120 100" aria-hidden="true">
      <g filter="url(#wc-rsvp)" fill="#a9c2b2">
        <ellipse cx="88" cy="68" rx="54" ry="40" opacity="0.3" />
        <ellipse cx="72" cy="58" rx="34" ry="24" opacity="0.2" />
      </g>
    </svg> -->

    <SectionTitle title="Анкета гостя" />
    <p v-reveal class="rsvp__intro">
      Пожалуйста, подтвердите своё присутствие до  <b>{{ wedding.rsvpDeadline }}</b> — так нам будет проще всё
      подготовить.
    </p>

    <Transition name="fade-swap" mode="out-in">
      <div v-if="status === 'sent'" key="sent" class="rsvp__done">
        <svg viewBox="0 0 40 36" class="rsvp__done-heart" aria-hidden="true">
          <path d="M20 33 C6 23 2 16 2 10.5 C2 5 6 2 10.5 2 C14.5 2 18 4.5 20 8 C22 4.5 25.5 2 29.5 2 C34 2 38 5 38 10.5 C38 16 34 23 20 33Z" />
        </svg>
        <p class="rsvp__done-title">Спасибо!</p>
        <p>Ваш ответ получен. Мы очень ждём встречи!</p>
        <button type="button" class="btn btn--wide rsvp__submit" @click="again">
          <svg class="rsvp__submit-wash" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true">
            <g filter="url(#wc-rsvp)" fill="#e9a3ad">
              <ellipse cx="150" cy="28" rx="138" ry="22" opacity="0.58" />
              <ellipse cx="125" cy="26" rx="92" ry="15" opacity="0.4" />
              <ellipse cx="185" cy="32" rx="76" ry="13" opacity="0.32" />
            </g>
          </svg>
          <span class="rsvp__submit-text">Заполнить ещё раз</span>
        </button>
      </div>

      <form v-else key="form" v-reveal class="rsvp__form" novalidate @submit.prevent="submit">
        <label class="field">
          <span class="field__label">Ваше имя и фамилия</span>
          <input
            v-model="form.name"
            class="field__input"
            :class="{ 'is-invalid': nameError }"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="Иван Иванов"
          />
          <span v-if="nameError" class="field__error">Пожалуйста, представьтесь</span>
        </label>

        <fieldset class="field">
          <legend class="field__label">Планируете ли вы присутствовать?</legend>
          <label class="choice">
            <input v-model="form.attending" type="radio" name="attending" value="yes" />
            <span class="choice__mark choice__mark--radio" />
            <span>Да, с радостью приду</span>
          </label>
          <label class="choice">
            <input v-model="form.attending" type="radio" name="attending" value="no" />
            <span class="choice__mark choice__mark--radio" />
            <span>Нет, к сожалению, не получится</span>
          </label>
          <label class="choice">
            <input v-model="form.attending" type="radio" name="attending" value="maybe" />
            <span class="choice__mark choice__mark--radio" />
            <span>Пока не уверен(а), сообщу</span>
          </label>
          <span v-if="attendError" class="field__error">Выберите вариант</span>
        </fieldset>

        <Transition name="expand">
          <div v-if="showsDetails" class="rsvp__more">
            <label class="field">
              <span class="field__label">В каком составе вы планируете присутствовать</span>
              <input
                v-model="form.composition"
                class="field__input"
                type="text"
                name="composition"
                placeholder="Анна, Иван, Стас"
              />
            </label>

            <fieldset class="field">
              <legend class="field__label">
                Предпочтения по алкоголю
                <small>Можно выбрать несколько вариантов</small>
              </legend>
              <div class="choice-grid">
                <label v-for="opt in wedding.alcoholOptions" :key="opt" class="choice">
                  <input v-model="form.alcohol" type="checkbox" :value="opt" @change="toggleNoAlcohol(opt)" />
                  <span class="choice__mark" />
                  <span>{{ opt }}</span>
                </label>
              </div>
            </fieldset>
          </div>
        </Transition>

        <label class="field">
          <span class="field__label">Комментарий <small>(аллергии, пожелания)</small></span>
          <textarea v-model="form.comment" class="field__input" rows="2" name="comment" />
        </label>

        <input v-model="form.honey" class="rsvp__honey" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />

        <button class="btn btn--wide rsvp__submit" type="submit" :disabled="status === 'sending'">
          <svg class="rsvp__submit-wash" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true">
            <g filter="url(#wc-rsvp)" fill="#e9a3ad">
              <ellipse cx="150" cy="28" rx="138" ry="22" opacity="0.58" />
              <ellipse cx="125" cy="26" rx="92" ry="15" opacity="0.4" />
              <ellipse cx="185" cy="32" rx="76" ry="13" opacity="0.32" />
            </g>
          </svg>
          <span class="rsvp__submit-text">{{ status === 'sending' ? 'Отправляем…' : 'Отправить' }}</span>
        </button>

        <p v-if="status === 'error'" class="rsvp__error">
          Не получилось отправить анкету ({{ errorText }}).
          <a :href="mailtoHref">Отправить письмом</a>
        </p>
      </form>
    </Transition>
  </div>
</template>
