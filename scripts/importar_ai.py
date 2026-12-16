"""Reconstruye el área de IA ("ai") de data/nodos.json a partir de ../ai-trainer/data/nodos.json.

Desde el 2026-12-16 los temas de IA viven en AI Trainer (arquitechthor.github.io/ai-trainer): sus fichas,
preguntas y estados se editan allí. Tech Trainer los sigue mostrando en la telaraña, en el radar y en las
evaluaciones de rama: cada nodo lleva "sitio": "ai-trainer", así que SpiderDatos.urlFicha() lleva a su ficha
allí y quiz.js pide allí sus preguntas. El progreso es el mismo (las dos webs usan las claves spider.*).

Se conservan los campos que solo tienen sentido aquí: los accesos a nodos de otras áreas (spring-ai en
spring-framework) y los relacionados con temas de Tech Trainer (los nodos sueltos de AI Trainer con
"sitio": "tech-trainer" no se importan). Ejecuta después python scripts/revisar_arbol.py.

Uso:
    python scripts/importar_ai.py
"""
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
NODOS = RAIZ / 'data' / 'nodos.json'
ORIGEN = RAIZ.parent / 'ai-trainer' / 'data' / 'nodos.json'
AREA = 'ai'
PADRE_AREA = 'software-engineer'


def main():
    if not ORIGEN.exists():
        sys.exit(f'No encuentro {ORIGEN}: clona ai-trainer al lado de tech-trainer.')
    nodos = json.loads(NODOS.read_text(encoding='utf-8'))
    origen = json.loads(ORIGEN.read_text(encoding='utf-8'))
    actuales = {n['id']: n for n in nodos}

    def es_ai(n, por_id):
        while n:
            if n['id'] == AREA:
                return True
            n = por_id.get(n.get('padre'))
        return False

    por_id_origen = {n['id']: n for n in origen}
    nuevos = []
    for n in origen:
        if n.get('tipo') == 'raiz' or n.get('sitio') or not es_ai(n, por_id_origen):
            continue
        n = dict(n)
        if n['id'] == AREA:
            n['padre'] = PADRE_AREA
        antes = actuales.get(n['id'], {})
        # Accesos y relacionados que apuntan fuera de la IA: solo existen aquí.
        for campo in ('accesos', 'relacionados'):
            fuera = [x for x in antes.get(campo, []) if x not in por_id_origen or por_id_origen[x].get('sitio')]
            dentro = [x for x in n.get(campo, []) if x in por_id_origen and not por_id_origen[x].get('sitio')]
            valor = dentro + [x for x in fuera if x not in dentro]
            if valor:
                n[campo] = valor
            else:
                n.pop(campo, None)
        n['sitio'] = 'ai-trainer'
        nuevos.append(n)

    ids_nuevos = {n['id'] for n in nuevos}
    viejos = [i for i, n in enumerate(nodos) if es_ai(n, actuales)]
    if not viejos:
        sys.exit('No encuentro el área "ai" en data/nodos.json.')
    pos = viejos[0]
    resto = [n for n in nodos if not es_ai(n, actuales)]
    # Se insertan donde estaba el área (los nodos de antes del área conservan su posición).
    antes = sum(1 for i in range(pos) if not es_ai(nodos[i], actuales))
    final = resto[:antes] + nuevos + resto[antes:]

    quitados = sorted(set(i for i in actuales if es_ai(actuales[i], actuales)) - ids_nuevos)
    NODOS.write_text(json.dumps(final, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f'Área de IA importada de AI Trainer: {len(nuevos)} nodos'
          + (f'; ya no están allí: {", ".join(quitados)}' if quitados else '') + '.')


if __name__ == '__main__':
    main()
